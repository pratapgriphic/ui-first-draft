export interface LoginRequest {
  email: string;
  passcode: string;
}

export interface LoginResponse {
  token: string;
  candidateId: string;
  name: string;
  email: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  candidateId: string | null;
  name: string | null;
  email: string | null;
}
