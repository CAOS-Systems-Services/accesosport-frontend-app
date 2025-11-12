import type { IAuthRepository } from '../../domain/repositories/auth.repository.interface';

export class LogoutUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(): Promise<void> {
    await this.authRepository.logout();

    // Redirigir al login
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }
}
