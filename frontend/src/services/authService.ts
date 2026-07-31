import api from './api';
import type {
  ApiResponse,
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  UpdateProfileData,
  User,
} from '@/types';

export const authService = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<ApiResponse<AuthResponse>>(
      '/auth/register',
      credentials
    );
    return data.data!;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      credentials
    );
    return data.data!;
  },

  getProfile: async (): Promise<User> => {
    const { data } = await api.get<ApiResponse<{ user: User }>>('/auth/profile');
    return data.data!.user;
  },

  updateProfile: async (profileData: UpdateProfileData): Promise<User> => {
    const { data } = await api.put<ApiResponse<{ user: User }>>(
      '/auth/profile',
      profileData
    );
    return data.data!.user;
  },
};
