export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  city: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t-01",
    quote:
      "Lumen didn't just sell our home — they curated a narrative around it. Every detail, from the staging to the closing dinner, felt considered.",
    name: "Eleanor & David Chen",
    role: "Sellers",
    city: "Pacific Palisades",
  },
  {
    id: "t-02",
    quote:
      "We were buying remotely from Singapore. Sofia walked us through every corner of the property on FaceTime — twice. Closed in nineteen days.",
    name: "Marcus Lim",
    role: "Buyer, Penthouse 28C",
    city: "Manhattan",
  },
  {
    id: "t-03",
    quote:
      "Their architectural eye is genuinely rare in this industry. They understood the Bauhaus references before I even finished my sentence.",
    name: "Imogen Hart",
    role: "Architect & Owner",
    city: "Notting Hill",
  },
  {
    id: "t-04",
    quote:
      "I've worked with five luxury brokers across three continents. Lumen is the only one I'd call my agent — and a friend.",
    name: "Rafael Costa",
    role: "Investor",
    city: "Saint-Tropez",
  },
];
