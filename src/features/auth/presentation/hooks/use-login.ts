'use client';

import { useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { LoginUseCase } from '../../application/use-cases/login.use-case';

import { TYPES } from '@/core/di/types';
import { container } from '@/core/di/container';

import type { LoginCredentials } from '../../domain/types/auth.types';

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();
  const searchParams = useSearchParams();

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError('');

    try {
      const loginUseCase = container.resolve<LoginUseCase>(TYPES.LoginUseCase);
      const user = await loginUseCase.execute(credentials);

      // Redirigir a la página que intentaba acceder o al dashboard
      const from = searchParams.get('from') || '/';
      router.push(from);

      return user;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al iniciar sesión';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    isLoading,
    error,
    clearError: () => setError(''),
  };
}
