type RoleTypes = "STUDENT" | "ADMIN" | "PARENT" | "COACH";

export interface Profile {}
export interface Team {}
export interface AuthUser {
  id: string;
  email: string;
  password: string;
  role?: RoleTypes;
  profiles?: Profile[];
  teams: Team[];
  createdAt?: Date;
  updatedAt?: Date;
}
export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}
