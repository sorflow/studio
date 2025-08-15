export interface User {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  replies?: Comment[];
}

export interface Note {
  id: string;
  author: User;
  content: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  rotation: number;
  color: 'pink' | 'mint' | 'butter' | 'sky' | 'lavender' | 'peach';
  tags: string[];
  comments: Comment[];
  zIndex: number;
}
