import axios from 'axios';

interface LoginResponse {
  token: string;
  role: string;
}

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await axios.post('/api/auth', { email, password });
    return response.data;
  } catch (error) {
    throw new Error('Credenciales inválidas');
  }
};

export const validateRole = (role: string, validRoles: string[]): boolean => {
  return validRoles.includes(role);
};

export const saveToken = (token: string): void => {
  localStorage.setItem('authToken', token);
};

export const getToken = (): string | null => {
  return localStorage.getItem('authToken');
};

export const logout = (): void => {
  localStorage.removeItem('authToken');
};