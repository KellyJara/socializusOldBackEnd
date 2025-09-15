import AsyncStorage from '@react-native-async-storage/async-storage';
import { io, Socket } from 'socket.io-client';
import {
  CHAT_SERVICE_URL,
  SOCKET_RECONNECTION_ATTEMPTS,
  SOCKET_RECONNECTION_DELAY,
  SOCKET_RECONNECTION_DELAY_MAX,
  SOCKET_TIMEOUT,
} from './config';
import { UserDto } from './socket/types';
import { ChatService } from './socket/chat/chat';
import { FriendService } from './socket/friends/friend';
import { UserService } from './socket/user/user';
import { PostService } from './socket/post/post';
import { CommentService } from './socket/comments/comment';
import { NotificationService } from './socket/notification/notification';
import { AppDispatch } from '../redux/Store';

interface UserConnectionAction {
  type: 'userChat/updateUserConnectionStatus';
  payload: {
    userId: string;
    isOnline: boolean;
    lastConnectedAt: string;
  };
}

interface SocketErrorAction {
  type: 'socket/error';
  payload: string;
}

type Action = UserConnectionAction | SocketErrorAction;

interface SocketState {
  socket: Socket | null;
  userId: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser' | null;
  isConnecting: boolean;
  connectionPromise: Promise<void> | null;
  isInitialized: boolean;
  retryCount: number;
}

interface DecodedToken {
  sub: string;
  iat?: number;
  exp?: number;
}

// Interface explicite pour SocketService
export interface SocketServiceInterface {
  chat: ChatService | null;
  friend: FriendService | null;
  user: UserService | null;
  post: PostService | null;
  comment: CommentService | null;
  notification: NotificationService | null;
  setDispatch: (dispatch: AppDispatch) => void;
  initialize: (userId: string, email: string, firstName?: string, lastName?: string, role?: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser') => Promise<void>;
  disconnect: () => void;
  isConnected: () => boolean;
  socket: Socket | null;
}

const decodeJwt = (token: string): DecodedToken => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const decoded = JSON.parse(jsonPayload);
    console.log(`SocketConnection: decoded JWT payload: sub=${decoded.sub}`);
    return decoded;
  } catch (error) {
    console.error('SocketConnection: failed to decode JWT token:', error);
    throw new Error('failed to decode JWT token');
  }
};

export class SocketConnection {
  private state: SocketState;
  private dispatch: AppDispatch | null;

  constructor(state: SocketState, dispatch: AppDispatch | null) {
    this.state = state;
    this.dispatch = dispatch;
    console.log('SocketConnection: constructor initialized');
  }

  private async refreshToken(): Promise<string | null> {
    try {
      console.log('SocketConnection: attempting to refresh token');
      const currentToken = await AsyncStorage.getItem('authToken');
      console.log('SocketConnection: current token:', currentToken ? 'present' : 'null');
      const response = await fetch(`${CHAT_SERVICE_URL}/auth/refresh-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`,
        },
        body: JSON.stringify({}),
      });
      const data = await response.json();
      if (data.token) {
        console.log('SocketConnection: new token retrieved:', data.token);
        await AsyncStorage.setItem('authToken', data.token);
        return data.token;
      }
      console.error('SocketConnection: no token in refresh response');
      return null;
    } catch (error) {
      console.error('SocketConnection: failed to refresh token:', error);
      return null;
    }
  }

  async initialize(
    userId: string,
    email: string,
    firstName?: string,
    lastName?: string,
    role?: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser'
  ): Promise<void> {
    if (this.state.isInitialized && this.isConnected() && this.state.userId === userId) {
      console.log(`SocketConnection: already initialized for userId=${userId}`);
      return;
    }
    if (this.state.isConnecting && this.state.connectionPromise) {
      console.log(`SocketConnection: connection in progress for userId=${userId}`);
      return this.state.connectionPromise;
    }
    this.state.isConnecting = true;
    this.state.connectionPromise = new Promise(async (resolve, reject) => {
      try {
        console.log(`SocketConnection: initializing for userId=${userId}`);
        let token = await AsyncStorage.getItem('authToken');
        console.log(`SocketConnection: Retrieved token: ${token ? token : 'null'}`);
        if (!token) {
          throw new Error('no authentication token found');
        }
        let tokenUserId: string;
        try {
          const decoded: DecodedToken = decodeJwt(token);
          tokenUserId = decoded.sub;
          console.log(`SocketConnection: decoded token userId=${tokenUserId}`);
        } catch (error) {
          console.error(`SocketConnection: failed to decode JWT for userId=${userId}`);
          throw error;
        }
        if (tokenUserId !== userId) {
          console.error(`SocketConnection: token userId=${tokenUserId} does not match provided userId=${userId}`);
          throw new Error('Token userId mismatch');
        }
        if (!role) {
          const userData = await AsyncStorage.getItem('user');
          if (userData) {
            const parsed = JSON.parse(userData);
            role = parsed.roleApp;
          }
          if (!role) {
            throw new Error('user role is missing');
          }
        }
        if (this.state.socket) {
          console.log(`SocketConnection: disconnecting existing socket for userId=${userId}`);
          this.disconnect();
        }
        this.state.userId = userId;
        this.state.email = email;
        this.state.firstName = firstName || null;
        this.state.lastName = lastName || null;
        this.state.role = role || null;
        console.log('SocketConnection: Initializing socket with query params:', { userId, email, firstName, lastName, role, token });
        this.state.socket = io(CHAT_SERVICE_URL, {
          query: { userId, email, firstName, lastName, role, token },
          transports: ['websocket'],
          reconnection: true,
          reconnectionAttempts: SOCKET_RECONNECTION_ATTEMPTS,
          reconnectionDelay: SOCKET_RECONNECTION_DELAY,
          reconnectionDelayMax: SOCKET_RECONNECTION_DELAY_MAX,
          timeout: SOCKET_TIMEOUT,
          autoConnect: true,
          forceNew: true,
        });
        this.state.socket.on('connect', () => {
          console.log(`SocketConnection: connected with userId=${userId}, role=${role}, socketId=${this.state.socket?.id}`);
          this.state.isConnecting = false;
          this.state.retryCount = 0;
          this.state.connectionPromise = null;
          this.state.isInitialized = true;
          this.state.socket?.emit('joinRoom', { roomId: userId }, (response: any) => {
            if (response?.error) {
              console.error(`SocketConnection: failed to join room for userId=${userId}:`, response.error);
            } else {
              console.log(`SocketConnection: joined room for userId=${userId}`);
            }
          });
          resolve();
        });
        this.state.socket.on('connect_error', async (error) => {
          console.error(`SocketConnection: connection error for userId=${userId}:`, error.message);
          this.state.retryCount++;
          if (error.message.includes('Invalid JWT token')) {
            console.log(`SocketConnection: attempting token refresh due to invalid token for userId=${userId}`);
            const newToken = await this.refreshToken();
            if (newToken) {
              console.log(`SocketConnection: retrying initialization with new token for userId=${userId}`);
              await this.initialize(userId, email, firstName, lastName, role);
              resolve();
              return;
            }
            console.error(`SocketConnection: token refresh failed for userId=${userId}`);
          }
          if (this.state.retryCount >= SOCKET_RECONNECTION_ATTEMPTS) {
            console.error(`SocketConnection: max reconnection attempts reached for userId=${userId}`);
            this.state.isConnecting = false;
            this.state.connectionPromise = null;
            this.state.isInitialized = false;
            this.resetState();
            reject(new Error('max reconnection attempts reached'));
          }
        });
        this.state.socket.on('reconnect', (attempt) => {
          console.log(`SocketConnection: reconnected for userId=${userId}, attempt=${attempt}`);
          this.state.retryCount = 0;
          this.state.socket?.emit('joinRoom', { roomId: userId }, (response: any) => {
            if (response?.error) {
              console.error(`SocketConnection: failed to join room after reconnect for userId=${userId}:`, response.error);
            } else {
              console.log(`SocketConnection: joined room after reconnect for userId=${userId}`);
            }
          });
        });
        this.state.socket.on('reconnect_attempt', () => {
          console.log(`SocketConnection: attempting reconnect for userId=${userId}`);
        });
        this.state.socket.on('authenticated', (data) => {
          console.log(`SocketConnection: authenticated for userId=${userId}, data=`, data);
          this.state.socket?.emit('joinRoom', { roomId: userId }, (response: any) => {
            if (response?.error) {
              console.error(`SocketConnection: failed to join room after auth for userId=${userId}:`, response.error);
            } else {
              console.log(`SocketConnection: joined room after auth for userId=${userId}`);
            }
          });
        });
        this.state.socket.on('disconnect', (reason) => {
          console.log(`SocketConnection: disconnected for userId=${userId}, reason=${reason}`);
          this.state.isConnecting = false;
          this.state.connectionPromise = null;
          this.state.isInitialized = false;
          this.dispatch?.({
            type: 'userChat/updateUserConnectionStatus',
            payload: {
              userId: this.state.userId || userId,
              isOnline: false,
              lastConnectedAt: new Date().toISOString(),
            },
          });
        });
        this.state.socket.on('error', async (error) => {
          console.error(`SocketConnection: server error for userId=${userId}:`, error);
          this.state.isConnecting = false;
          this.state.connectionPromise = null;
          this.state.isInitialized = false;
          if (error.message === 'Invalid JWT token') {
            console.log(`SocketConnection: attempting token refresh for userId=${userId}`);
            const newToken = await this.refreshToken();
            if (newToken) {
              console.log(`SocketConnection: retrying initialization with new token for userId=${userId}`);
              await this.initialize(userId, email, firstName, lastName, role);
              resolve();
              return;
            }
            console.error(`SocketConnection: token refresh failed for userId=${userId}`);
          }
          this.resetState();
          this.dispatch?.({
            type: 'socket/error',
            payload: error.message,
          });
          reject(error);
        });
        this.state.socket.on('joinPrivateSuccess', (data) => {
          console.log(`SocketConnection: joinPrivateSuccess for userId=${userId}, data=`, data);
        });
        this.state.socket.on('privateMessage', (data) => {
          console.log(`SocketConnection: privateMessage for userId=${userId}, data=`, data);
        });
      } catch (error) {
        console.error(`SocketConnection: initialization failed for userId=${userId}:`, error);
        this.state.isConnecting = false;
        this.state.connectionPromise = null;
        this.state.isInitialized = false;
        this.resetState();
        reject(error);
      }
    });
    return this.state.connectionPromise;
  }

  disconnect() {
    if (this.state.socket) {
      console.log(`SocketConnection: disconnecting for userId=${this.state.userId}`);
      this.state.socket.removeAllListeners();
      try {
        this.state.socket.disconnect();
      } catch (error: unknown) {
        if (error instanceof Error && error.message.includes('WebSocket is closed before the connection is established')) {
          console.log('SocketConnection: connection closed before establishing, ignoring warning');
        } else {
          console.error('SocketConnection: disconnection error:', error);
        }
      }
      this.resetState();
    } else {
      console.log('SocketConnection: no socket to disconnect');
      this.resetState();
    }
  }

  isConnected(): boolean {
    const connected = this.state.socket !== null && this.state.socket.connected;
    console.log(`SocketConnection: isConnected for userId=${this.state.userId}, connected=${connected}`);
    return connected;
  }

  getSocket(): Socket | null {
    console.log(`SocketConnection: getting socket for userId=${this.state.userId}, connected=${this.state.socket?.connected}`);
    return this.state.socket;
  }

  getState(): SocketState {
    console.log(`SocketConnection: getting state for userId=${this.state.userId}`);
    return this.state;
  }

  private resetState() {
    console.log('SocketConnection: resetting state');
    this.state.socket = null;
    this.state.isConnecting = false;
    this.state.connectionPromise = null;
    this.state.isInitialized = false;
    this.state.retryCount = 0;
  }
}

export class SocketService implements SocketServiceInterface {
  private state: SocketState;
  private dispatch: AppDispatch | null;
  private connection: SocketConnection;
  public chat: ChatService | null;
  public friend: FriendService | null;
  public user: UserService | null;
  public post: PostService | null;
  public comment: CommentService | null;
  public notification: NotificationService | null;

  constructor() {
    this.state = {
      socket: null,
      userId: null,
      email: null,
      firstName: null,
      lastName: null,
      role: null,
      isConnecting: false,
      connectionPromise: null,
      isInitialized: false,
      retryCount: 0,
    };
    this.dispatch = null;
    this.connection = new SocketConnection(this.state, this.dispatch);
    this.chat = null;
    this.friend = null;
    this.user = null;
    this.post = null;
    this.comment = null;
    this.notification = null;
    console.log('SocketService: constructor initialized');
  }

  setDispatch(dispatch: AppDispatch) {
    console.log('SocketService: setting dispatch');
    this.dispatch = dispatch;
    this.connection = new SocketConnection(this.state, this.dispatch);
  }

  initializeServices() {
    console.log('SocketService: initializing services');
    if (!this.dispatch) {
      console.error('SocketService: dispatch is not set');
      throw new Error('dispatch must be set before initializing services');
    }
    this.chat = new ChatService(this.connection, this.dispatch);
    this.friend = new FriendService(this.connection, this.dispatch);
    this.user = new UserService(this.connection, this.dispatch);
    this.post = new PostService(this.connection, this.dispatch);
    this.comment = new CommentService(this.connection, this.dispatch);
    this.notification = new NotificationService(this.connection, this.dispatch);
  }

  async initialize(userId: string, email: string, firstName?: string, lastName?: string, role?: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser'): Promise<void> {
    console.log(`SocketService: initializing with userId=${userId}`);
    try {
      await this.connection.initialize(userId, email, firstName, lastName, role);
      this.initializeServices();
      this.chat?.setupEventHandlers();
      this.friend?.setupEventHandlers();
      this.user?.setupEventHandlers();
      this.post?.setupEventHandlers();
      this.comment?.setupEventHandlers();
      this.notification?.setupEventHandlers();
      console.log(`SocketService: event handlers set up for userId=${userId}`);
    } catch (error) {
      console.error(`SocketService: initialization failed for userId=${userId}:`, error);
      setTimeout(() => this.initialize(userId, email, firstName, lastName, role), 5000);
      throw error;
    }
  }

  disconnect() {
    console.log('SocketService: disconnecting');
    this.connection.disconnect();
    this.chat = null;
    this.friend = null;
    this.user = null;
    this.post = null;
    this.comment = null;
    this.notification = null;
  }

  isConnected(): boolean {
    const connected = this.connection.isConnected();
    console.log(`SocketService: isConnected=${connected}`);
    return connected;
  }

  get socket(): Socket | null {
    return this.connection.getSocket();
  }
}

export const socketService = new SocketService();