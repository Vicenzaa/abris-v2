export interface Property {
  id: string;
  title: string;
  description: string;
  image?: string;
  type: 'house' | 'apartment' | 'land';
  location: string;
  surface: number;
  price: number;
  available: boolean;
}