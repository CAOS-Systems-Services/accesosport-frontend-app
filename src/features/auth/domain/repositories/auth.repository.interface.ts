import type { User } from '../entities/user.entity';
import type {
  SignupCredentials,
  LoginCredentials,
} from '../types/auth.types';

export interface IAuthRepository {
  signup(credentials: SignupCredentials): Promise<User>;
  login(credentials: LoginCredentials): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
}
