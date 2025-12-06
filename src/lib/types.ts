export interface Attraction {
  id: string;
  name: string;
  category: "Historical" | "Nature" | "Religious" | "Modern";
  image: string;
}

export interface Hotel {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  attractions: Attraction[];
  hotels: Hotel[];
}

export interface Expense {
  category: string;
  amount: number;
  color: string;
}