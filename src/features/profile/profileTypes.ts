export interface Profile {
  id: string;
  userId: string;
  fullName: string;
  birthDate: string;
  gender: string;
  school: string;
  level: string;
  verified: boolean;
}
export interface ProfileState {
  profile: Profile | null;
  profiles: Profile[];
  loading: boolean;
  error: string | null;
}
