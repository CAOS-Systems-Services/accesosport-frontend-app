'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthApiRepository } from '../../api/auth-api.repository';
import { LogoutUseCase } from '../../application/use-cases/logout.use-case';
import type { User } from '../../domain/entities/user.entity';

const repository = new AuthApiRepository();
const logoutUseCase = new LogoutUseCase(repository);

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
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
