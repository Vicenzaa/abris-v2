export type Property = {
  id: string;
  title: string;
  price: number;
  location: string;
  status: "available" | "sold" | "reserved";
};