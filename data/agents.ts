export type Agent = {
  id: string;
  name: string;
  title: string;
  image: string;
  email: string;
  phone: string;
  sales: string;
};

export const agents: Agent[] = [
  {
    id: "a-01",
    name: "Sofia Hernández",
    title: "Director, West Coast",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
    email: "sofia@lumenestates.com",
    phone: "+1 (310) 555 0142",
    sales: "$420M+",
  },
  {
    id: "a-02",
    name: "Julien Marchand",
    title: "Principal, International",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    email: "julien@lumenestates.com",
    phone: "+33 1 76 55 02 31",
    sales: "$610M+",
  },
  {
    id: "a-03",
    name: "Amara Okafor",
    title: "Senior Advisor, NYC",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
    email: "amara@lumenestates.com",
    phone: "+1 (212) 555 0188",
    sales: "$285M+",
  },
  {
    id: "a-04",
    name: "Hiroshi Tanaka",
    title: "Partner, Architecture",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=900&q=80",
    email: "hiroshi@lumenestates.com",
    phone: "+1 (415) 555 0177",
    sales: "$340M+",
  },
];
