export interface Profile {
  id: number;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string | null;
  college: string | null;
  interests: string[];
}

export interface ProfileRow {
  id: number;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string | null;
  college: string | null;
  interests: string;
}

export interface MatchedProfile extends Profile {
  matchedAt: string;
}

export type SwipeAction = 'like' | 'pass';

export interface SwipeResponse {
  matched: boolean;
  matchedProfile?: {
    id: number;
    name: string;
    photo: string;
  };
}
