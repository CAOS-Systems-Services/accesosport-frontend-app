export { initializeAuthDI } from './auth.di';

export { AUTH_TYPES } from './auth.types';

// Domain
export { User } from './domain/entities/user.entity';
export type {
  SignupCredentials,
  LoginCredentials,
  AuthResponse,
} from './domain/types/auth.types';
export type { IAuthRepository } from './domain/repositories/auth.repository.interface';

// Presentation
export { useAuth } from './presentation/hooks/use-auth';
export { useLogin } from './presentation/hooks/use-login';
export { useSignup } from './presentation/hooks/use-signup';
export { LoginForm } from './presentation/components/login-form';
export { SignupForm } from './presentation/components/signup-form';


