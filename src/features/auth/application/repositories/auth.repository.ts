import type { User } from '../../domain/entities/user.entity';
import type {
  SignupCredentials,
  LoginCredentials,
} from '../../domain/types/auth.types';

export interface AuthRepository {
  signup(credentials: SignupCredentials): Promise<User>;
  login(credentials: LoginCredentials): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
}
