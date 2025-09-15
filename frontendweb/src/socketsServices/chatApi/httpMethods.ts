// frontendweb/src/socketsServices/chatApi/httpMethods.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { CHAT_SERVICE_URL } from '../config';
import { ErrorResponse } from './types';

export const get = async <T>(endpoint: string, config: AxiosRequestConfig = {}): Promise<T> => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    console.log(`httpMethods GET: token=${token ? 'present' : 'null'}, endpoint=${CHAT_SERVICE_URL}${endpoint}`);
    const headers: { [key: string]: string } = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await axios.get(`${CHAT_SERVICE_URL}${endpoint}`, {
      headers,
      params: config.params,
    });
    console.log(`httpMethods GET: status=${response.status}, data=`, response.data);
    if (response.data === undefined || response.data === null) {
      throw new Error('aucune donnée reçue dans la réponse');
    }
    return response.data as T;
  } catch (error: unknown) {
    const axiosError = error as AxiosError;
    console.error(`httpMethods GET failed: status=${axiosError.response?.status}, message=`, axiosError.response?.data || axiosError.message);
    const errorResponse: ErrorResponse = {
      error: (axiosError.response?.data as { error?: string })?.error || 'échec de la requête GET',
      action: 'veuillez réessayer',
      status: axiosError.response?.status,
    };
    if (!axiosError.response) {
      errorResponse.error = 'erreur réseau : impossible de contacter le serveur';
      errorResponse.action = 'vérifiez votre connexion et réessayez';
    } else if (axiosError.response.status === 401) {
      errorResponse.error = 'non autorisé : token invalide ou expiré';
      errorResponse.action = 'veuillez vous reconnecter';
    } else if (axiosError.response.status === 403) {
      errorResponse.error = 'accès interdit';
      errorResponse.action = 'vous n’avez pas les permissions nécessaires';
    }
    throw errorResponse;
  }
};

export const post = async <T>(endpoint: string, data: unknown, config: AxiosRequestConfig = {}): Promise<T> => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    console.log(`httpMethods POST: token=${token ? 'present' : 'null'}, endpoint=${CHAT_SERVICE_URL}${endpoint}`);
    const headers: { [key: string]: string } = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (data instanceof FormData) {
      console.log('httpMethods POST: sending FormData');
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      headers['Content-Type'] = 'application/json';
    }
    const response = await axios.post(`${CHAT_SERVICE_URL}${endpoint}`, data, {
      headers,
      ...config,
    });
    console.log(`httpMethods POST: status=${response.status}, data=`, response.data);
    if (response.data === undefined || response.data === null) {
      throw new Error('aucune donnée reçue dans la réponse');
    }
    return response.data as T;
  } catch (error: unknown) {
    const axiosError = error as AxiosError;
    console.error(`httpMethods POST failed: status=${axiosError.response?.status}, message=`, axiosError.response?.data || axiosError.message);
    const errorResponse: ErrorResponse = {
      error: (axiosError.response?.data as { error?: string })?.error || 'échec de la requête POST',
      action: 'veuillez réessayer',
      status: axiosError.response?.status,
    };
    if (!axiosError.response) {
      errorResponse.error = 'erreur réseau : impossible de contacter le serveur';
      errorResponse.action = 'vérifiez votre connexion et réessayez';
    } else if (axiosError.response.status === 401) {
      errorResponse.error = 'non autorisé : token invalide ou expiré';
      errorResponse.action = 'veuillez vous reconnecter';
    }
    throw errorResponse;
  }
};

// put et del pareil, avec getItem('authToken')
export const put = async <T>(endpoint: string, data: unknown, config: AxiosRequestConfig = {}): Promise<T> => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    console.log(`httpMethods PUT: token=${token ? 'present' : 'null'}, endpoint=${CHAT_SERVICE_URL}${endpoint}`);
    const headers: { [key: string]: string } = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (data instanceof FormData) {
      console.log('httpMethods PUT: sending FormData');
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      headers['Content-Type'] = 'application/json';
    }
    const response = await axios.put(`${CHAT_SERVICE_URL}${endpoint}`, data, {
      headers,
      ...config,
    });
    console.log(`httpMethods PUT: status=${response.status}, data=`, response.data);
    if (response.data === undefined || response.data === null) {
      throw new Error('aucune donnée reçue dans la réponse');
    }
    return response.data as T;
  } catch (error: unknown) {
    const axiosError = error as AxiosError;
    console.error(`httpMethods PUT failed: status=${axiosError.response?.status}, message=`, axiosError.response?.data || axiosError.message);
    const errorResponse: ErrorResponse = {
      error: (axiosError.response?.data as { error?: string })?.error || 'échec de la requête PUT',
      action: 'veuillez réessayer',
      status: axiosError.response?.status,
    };
    if (!axiosError.response) {
      errorResponse.error = 'erreur réseau : impossible de contacter le serveur';
      errorResponse.action = 'vérifiez votre connexion et réessayez';
    } else if (axiosError.response.status === 401) {
      errorResponse.error = 'non autorisé : token invalide ou expiré';
      errorResponse.action = 'veuillez vous reconnecter';
    }
    throw errorResponse;
  }
};

export const del = async <T>(endpoint: string, config: { data?: unknown } & AxiosRequestConfig = {}): Promise<T> => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    console.log(`httpMethods DEL: token=${token ? 'present' : 'null'}, endpoint=${CHAT_SERVICE_URL}${endpoint}`);
    const headers: { [key: string]: string } = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    const response = await axios.delete(`${CHAT_SERVICE_URL}${endpoint}`, {
      headers,
      data: config.data,
      ...config,
    });
    console.log(`httpMethods DEL: status=${response.status}, data=`, response.data);
    return response.data as T;
  } catch (error: unknown) {
    const axiosError = error as AxiosError;
    console.error(`httpMethods DEL failed: status=${axiosError.response?.status}, message=`, axiosError.response?.data || axiosError.message);
    const errorResponse: ErrorResponse = {
      error: (axiosError.response?.data as { error?: string })?.error || 'échec de la requête DEL',
      action: 'veuillez réessayer',
      status: axiosError.response?.status,
    };
    if (!axiosError.response) {
      errorResponse.error = 'erreur réseau : impossible de contacter le serveur';
      errorResponse.action = 'vérifiez votre connexion et réessayez';
    } else if (axiosError.response.status === 401) {
      errorResponse.error = 'non autorisé : token invalide ou expiré';
      errorResponse.action = 'veuillez vous reconnecter';
    }
    throw errorResponse;
  }
};