import type { User } from '../../domain/entities/user.entity';
import type { SignupCredentials } from '../../domain/types/auth.types';

import type { IAuthRepository } from '../../domain/repositories/auth.repository.interface';

export class SignupUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(credentials: SignupCredentials): Promise<User> {
    // Validaciones de negocio
    if (credentials.password !== credentials.passwordConfirmation) {
      throw new Error('Las contraseñas no coinciden');
    }

    if (credentials.password.length < 8) {
      throw new Error('La contraseña debe tener al menos 8 caracteres');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.email)) {
      throw new Error('El correo electrónico no es válido');
    }

    // Ejecutar registro
    const user = await this.authRepository.signup(credentials);

    return user;
  }
}
