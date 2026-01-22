
export enum UserRole {
  CLIENT = 'CLIENT',
  LAWYER = 'LAWYER',
  GUEST = 'GUEST'
}

export enum Language {
  ENGLISH = 'EN',
  HINDI = 'HI',
  TELUGU = 'TE'
}

export interface Lawyer {
  id: string;
  name: string;
  photo?: string;
  practiceAreas: string[];
  experience: number;
  casesHandled: number;
  feeRange: [number, number];
  languages: string[];
  courts: string[];
  rating: number;
  isVerified: boolean;
  location: {
    lat: number;
    lng: number;
    city: string;
  };
  availability: 'Available' | 'Busy' | 'Offline';
}

export interface Case {
  id: string;
  title: string;
  status: 'Pending' | 'Ongoing' | 'Closed';
  lawyerName: string;
  nextHearing: string;
  description: string;
}

export interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}
