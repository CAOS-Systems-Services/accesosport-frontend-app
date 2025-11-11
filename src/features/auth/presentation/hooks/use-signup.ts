'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { AuthApiRepository } from '../../api/auth-api.repository';

import { SignupUseCase } from '../../application/use-cases/signup.use-case';

import type { SignupCredentials } from '../../domain/types/auth.types';

const repository = new AuthApiRepository();
const signupUseCase = new SignupUseCase(repository);

export function useSignup() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    setError('');

    try {
      const user = await signupUseCase.execute(credentials);

      // Redirigir al dashboard
      router.push('/');

      return user;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al crear la cuenta';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    signup,
    isLoading,
    error,
    clearError: () => setError(''),
  };
}
