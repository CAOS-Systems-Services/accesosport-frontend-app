'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { AuthApiRepository } from '../../api/auth-api.repository';
import type { LoginCredentials } from '../../domain/types/auth.types';

const repository = new AuthApiRepository();
const loginUseCase = new LoginUseCase(repository);

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();
  const searchParams = useSearchParams();

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError('');

    try {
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
