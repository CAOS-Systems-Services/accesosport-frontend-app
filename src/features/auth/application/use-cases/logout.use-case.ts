import type { AuthRepository } from '../repositories/auth.repository';

export class LogoutUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<void> {
    await this.authRepository.logout();

    // Redirigir al login
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }
}
