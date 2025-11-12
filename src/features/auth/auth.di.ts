import { LoginUseCase } from './application/use-cases/login.use-case';
import { LogoutUseCase } from './application/use-cases/logout.use-case';
import { SignupUseCase } from './application/use-cases/signup.use-case';

import { container } from '@/core/di/container';

import { IAuthRepository } from './domain/repositories/auth.repository.interface';

import { AuthApiRepository } from './infrastructure/repositories/auth-api.repository';

import { AUTH_TYPES } from './auth.types';

export function initializeAuthDI() {
  // Repository (Singleton)
  container.registerFactory(
    AUTH_TYPES.AuthRepository,
    () =>
      new AuthApiRepository(
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
      )
  );

  // Use Cases (Transient - new instance each time)
  container.registerFactory(AUTH_TYPES.LoginUseCase, () => {
    const authRepository = container.resolve<IAuthRepository>(
      AUTH_TYPES.AuthRepository
    );
    return new LoginUseCase(authRepository);
  });

  container.registerFactory(AUTH_TYPES.SignUpUseCase, () => {
    const authRepository = container.resolve<IAuthRepository>(
      AUTH_TYPES.AuthRepository
    );
    return new SignupUseCase(authRepository);
  });

  container.registerFactory(AUTH_TYPES.LogoutUseCase, () => {
    const authRepository = container.resolve<IAuthRepository>(
      AUTH_TYPES.AuthRepository
    );
    return new LogoutUseCase(authRepository);
  });
}
