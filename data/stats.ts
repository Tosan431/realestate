export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export const stats: Stat[] = [
  { id: "s-01", label: "Properties sold", value: 1280, suffix: "+" },
  { id: "s-02", label: "Cities worldwide", value: 42 },
  { id: "s-03", label: "Happy clients", value: 3400, suffix: "+" },
  { id: "s-04", label: "Years curating homes", value: 18 },
];
