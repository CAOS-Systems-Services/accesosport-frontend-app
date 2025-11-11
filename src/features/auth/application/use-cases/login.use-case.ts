import type { AuthRepository } from '../repositories/auth.repository';
import type { LoginCredentials } from '../../domain/types/auth.types';
import type { User } from '../../domain/entities/user.entity';

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(credentials: LoginCredentials): Promise<User> {
    // Validaciones de negocio
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.email)) {
      throw new Error('El correo electrónico no es válido');
    }

    if (!credentials.password || credentials.password.length < 6) {
      throw new Error('La contraseña es requerida');
    }

    // Ejecutar login
    const user = await this.authRepository.login(credentials);

    return user;
  }
}
