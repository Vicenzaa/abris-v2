// eslint-disable-next-line @typescript-eslint/no-unused-vars
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  status: 'available' | 'sold' | 'coming-soon';
  location: string;
  surface: number;
  price: number;
}