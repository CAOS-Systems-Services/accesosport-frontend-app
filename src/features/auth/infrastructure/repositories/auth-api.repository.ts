import axios, { type AxiosInstance } from 'axios';
import Cookies from 'js-cookie';

import type { IAuthRepository } from '../../domain/repositories/auth.repository.interface';

import { User } from '../../domain/entities/user.entity';
import type {
  SignupCredentials,
  LoginCredentials,
  AuthResponse,
} from '../../domain/types/auth.types';

export class AuthApiRepository implements IAuthRepository {
  private client: AxiosInstance;

  constructor(baseURL: string = 'http://localhost:8080') {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    // Interceptor para agregar token a las peticiones
    this.client.interceptors.request.use((config) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    });
  }

  async signup(credentials: SignupCredentials): Promise<User> {
    try {
      const response = await this.client.post<AuthResponse>(
        '/auth/signup',
        credentials
      );

      const user = new User(
        response.data.id,
        response.data.email,
        response.data.roles,
        response.data.token
      );

      this.saveAuthData(user);

      return user;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 409) {
          throw new Error('El correo electrónico ya está registrado');
        }
        if (error.response?.status === 400) {
          throw new Error('Datos inválidos. Verifica la información ingresada');
        }
        throw new Error(
          error.response?.data?.message || 'Error al crear la cuenta'
        );
      }
      throw new Error('Error de conexión con el servidor');
    }
  }

  async login(credentials: LoginCredentials): Promise<User> {
    try {
      const response = await this.client.post<AuthResponse>(
        '/auth/login',
        credentials
      );

      const user = new User(
        response.data.id,
        response.data.email,
        response.data.roles,
        response.data.token
      );

      this.saveAuthData(user);

      return user;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Credenciales inválidas');
        }
        throw new Error(
          error.response?.data?.message || 'Error al iniciar sesión'
        );
      }
      throw new Error('Error de conexión con el servidor');
    }
  }

  async logout(): Promise<void> {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
    Cookies.remove('auth_token', { path: '/' });
  }

  async getCurrentUser(): Promise<User | null> {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user');

      if (token && userData) {
        const user = JSON.parse(userData);
        return new User(user.id, user.email, user.roles, token);
      }
    }
    return null;
  }

  private saveAuthData(user: User): void {
    if (typeof window !== 'undefined') {
      // localStorage
      localStorage.setItem('auth_token', user.token);
      localStorage.setItem(
        'user',
        JSON.stringify({
          id: user.id,
          email: user.email,
          roles: user.roles,
        })
      );

      // Cookie para middleware
      Cookies.set('auth_token', user.token, {
        expires: 7,
        path: '/',
        secure: true,
        sameSite: 'Lax',
      });
    }
  }
}
