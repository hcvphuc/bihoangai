import { LucideIcon } from 'lucide-react';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  price: string;
  color: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export enum ChatRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
}