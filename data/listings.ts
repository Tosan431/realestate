export type Listing = {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: "Villa" | "Penthouse" | "Estate" | "Loft" | "Townhouse";
  status: "For Sale" | "New" | "Featured";
  image: string;
  tag?: string;
};

export const listings: Listing[] = [
  {
    id: "ls-001",
    title: "Casa Veridian",
    location: "Pacific Palisades, CA",
    price: 12450000,
    beds: 5,
    baths: 6,
    sqft: 7800,
    type: "Villa",
    status: "Featured",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
    tag: "Ocean View",
  },
  {
    id: "ls-002",
    title: "The Highline Penthouse",
    location: "Manhattan, NY",
    price: 8900000,
    beds: 3,
    baths: 4,
    sqft: 4200,
    type: "Penthouse",
    status: "New",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    tag: "Skyline",
  },
  {
    id: "ls-003",
    title: "Maison Lumière",
    location: "Saint-Tropez, FR",
    price: 18750000,
    beds: 7,
    baths: 8,
    sqft: 11200,
    type: "Estate",
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    tag: "Waterfront",
  },
  {
    id: "ls-004",
    title: "Atelier Loft 09",
    location: "Brooklyn, NY",
    price: 2350000,
    beds: 2,
    baths: 2,
    sqft: 2100,
    type: "Loft",
    status: "New",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    tag: "Industrial",
  },
  {
    id: "ls-005",
    title: "Glass House Tahoe",
    location: "Lake Tahoe, NV",
    price: 6750000,
    beds: 4,
    baths: 5,
    sqft: 5400,
    type: "Villa",
    status: "Featured",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
    tag: "Lakefront",
  },
  {
    id: "ls-006",
    title: "Townhouse 47",
    location: "Notting Hill, London",
    price: 4250000,
    beds: 4,
    baths: 3,
    sqft: 3100,
    type: "Townhouse",
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1600&q=80",
    tag: "Heritage",
  },
];
