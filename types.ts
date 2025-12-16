export interface Course {
  id: string;
  date: string;
  title: string;
  price: string;
  limit: string;
  description: string;
  bonus?: {
    imageUrl: string;
    text: string;
  };
  modules?: string[];
}

export interface Feature {
  title: string;
  description: string;
}

export interface Mentor {
  name: string;
  role: string;
  bio: string[];
  quote: string;
  imageUrl: string;
}