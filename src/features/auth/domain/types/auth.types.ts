export interface SignupCredentials {
  email: string;
  password: string;
  passwordConfirmation: string;
  role: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  id: string;
  email: string;
  roles: string[];
  token: string;
}
