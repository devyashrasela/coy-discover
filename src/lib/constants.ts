import { Profile } from './types';

export const CURRENT_USER_ID = 1;

export const CURRENT_USER: Profile = {
  id: 1,
  name: 'Dev',
  age: 22,
  photo: 'https://i.pravatar.cc/400?img=68',
  bio: 'Building cool things 🚀',
  city: 'Delhi',
  college: 'IIT Delhi',
  interests: ['Tech', 'Music', 'Travel'],
};

export const PRE_LIKED_IDS = [2, 5, 8, 12, 17, 22, 27];
