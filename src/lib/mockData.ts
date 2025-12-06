import { Destination, Expense } from "./types";

export const destinations: Destination[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    description: "The City of Dreams, known for its colonial architecture and Bollywood.",
    image: "https://images.unsplash.com/photo-1529253355930-ddbe9371f756?w=800&q=80",
    attractions: [
      { id: "1", name: "Gateway of India", category: "Historical", image: "/gateway.jpg" },
      { id: "2", name: "Marine Drive", category: "Nature", image: "/marine.jpg" },
    ],
    hotels: [
      { id: "h1", name: "Taj Mahal Palace", price: 15000, rating: 5, image: "/taj.jpg" },
      { id: "h2", name: "City Budget Stay", price: 2500, rating: 3.5, image: "/budget.jpg" },
    ]
  },
  {
    id: "delhi",
    name: "Delhi",
    description: "The capital city, a perfect blend of history and modernity.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    attractions: [
      { id: "3", name: "Red Fort", category: "Historical", image: "/redfort.jpg" },
      { id: "4", name: "Lotus Temple", category: "Religious", image: "/lotus.jpg" },
    ],
    hotels: [
      { id: "h3", name: "Imperial Hotel", price: 12000, rating: 4.8, image: "/imperial.jpg" },
    ]
  },
  {
    id: "jaipur",
    name: "Jaipur",
    description: "The Pink City, famous for its palaces and forts.",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
    attractions: [],
    hotels: []
  },
  {
    id: "goa",
    name: "Goa",
    description: "Known for its beaches, nightlife, and Portuguese heritage.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    attractions: [],
    hotels: []
  }
];

export const userExpenses: Expense[] = [
  { category: "Transport", amount: 5000, color: "#2563eb" },
  { category: "Hotels", amount: 12000, color: "#1e293b" },
  { category: "Food", amount: 4500, color: "#64748b" },
  { category: "Activities", amount: 2000, color: "#94a3b8" },
];