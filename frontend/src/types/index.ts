export type AlgorithmType =
  | 'sorting'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'binary-tree'
  | 'bst'
  | 'heap'
  | 'graph'
  | 'path-finding';

export type ModuleType = AlgorithmType;

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SavedVisualization {
  _id: string;
  userId: string;
  title: string;
  description: string;
  module: ModuleType;
  algorithm: string;
  state: Record<string, unknown>;
  thumbnail?: string;
  createdAt: string;
  updatedAt: string;
  /** @deprecated legacy */
  input?: Record<string, unknown>;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

export interface AlgorithmCard {
  id: AlgorithmType;
  title: string;
  description: string;
  path: string;
  icon: string;
  color: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface UpdateProfileData {
  name?: string;
  avatar?: string;
}

export interface SaveVisualizationPayload {
  title: string;
  description?: string;
  module: ModuleType;
  algorithm?: string;
  state: Record<string, unknown>;
  thumbnail?: string;
}

export interface UpdateVisualizationPayload {
  title?: string;
  description?: string;
  algorithm?: string;
  state?: Record<string, unknown>;
  thumbnail?: string;
}
