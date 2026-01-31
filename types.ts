
export type ItemStatus = 'lost' | 'found';

export interface LostFoundItem {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  date: string;
  status: ItemStatus;
  isRecovered: boolean;
  reporterName: string;
  imageUrl?: string;
  matchScore?: number;
}

export type ViewState = 'landing' | 'login' | 'report' | 'dashboard' | 'profile';

export interface User {
  email: string;
  name: string;
  stationName?: string;
}
