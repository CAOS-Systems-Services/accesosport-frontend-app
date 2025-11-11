import type { User } from '../../domain/entities/user.entity';
import type { SignupCredentials } from '../../domain/types/auth.types';

import type { AuthRepository } from '../repositories/auth.repository';

export class SignupUseCase {
  constructor(private authRepository: AuthRepository) {}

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

    // Guardar token en localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', user.token);
      localStorage.setItem(
        'user',
        JSON.stringify({
          id: user.id,
          email: user.email,
          roles: user.roles,
        })
      );
    }

    return user;
  }
}
