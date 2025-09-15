import { Socket } from 'socket.io';

/**
 * 🇬🇧 Interface for a socket with a userId property.
 * 🇫🇷 Interface pour un socket avec une propriété userId.
 */
interface ISocket extends Socket {
  userId?: string
} // GB, Add additionnal property if only needed
