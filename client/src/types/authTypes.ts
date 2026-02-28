export interface User {
    _id: string;
    name: string;
    nickname: string;
    email: string;
    avatar?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
    name: string;
    email: string;
    password: string;
}

export interface UpdateProfilePayload {
    name?: string;
    nickname?: string;
    avatar?: string | File;
}
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  checkingAuth: boolean;
  login: (data: LoginPayload) => Promise<void>;
  signup: (data: SignupPayload) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateProfile: (data: UpdateProfilePayload) => Promise<void>;
}
