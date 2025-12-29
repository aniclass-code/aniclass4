
export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Recommendation {
  id: number;
  text: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
}
