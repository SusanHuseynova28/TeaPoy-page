export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  createdAt?: string;
}

export interface AuthResponse {
  status: string;
  token: string;
  data: {
    user: User;
  };
}