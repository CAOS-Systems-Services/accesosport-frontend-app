'use client';

import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { LogoutUseCase } from '../../application/use-cases/logout.use-case';

import { TYPES } from '@/core/di/types';
import { container } from '@/core/di/container';

import type { User } from '../../domain/entities/user.entity';
import { IAuthRepository } from '../../domain/repositories/auth.repository.interface';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const repository = container.resolve<IAuthRepository>(TYPES.AuthRepository);
        const currentUser = await repository.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Error loading user:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const logout = async () => {
    try {
      const logoutUseCase = container.resolve<LogoutUseCase>(TYPES.LogoutUseCase);
      await logoutUseCase.execute();
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const requireAuth = () => {
    if (!loading && !user) {
      router.push('/login');
    }
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
    requireAuth,
  };
}
