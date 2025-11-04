export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  nombre: string;
}

export interface User {
  id: number;
  email: string;
  nombre: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
