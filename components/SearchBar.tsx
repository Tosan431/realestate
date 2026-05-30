"use client";

import { MapPin, Home, DollarSign, Search } from "lucide-react";

export default function SearchBar() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_auto] items-stretch gap-2 rounded-2xl bg-card/95 backdrop-blur-md p-2 shadow-[0_20px_60px_-15px_rgba(20,54,110,0.25)] ring-1 ring-ink/5"
      aria-label="Property search"
    >
      <Field icon={<MapPin size={16} />} label="Location" placeholder="City, neighborhood…" />
      <Field
        as="select"
        icon={<Home size={16} />}
        label="Property type"
        options={["Any type", "Villa", "Penthouse", "Estate", "Loft", "Townhouse"]}
      />
      <Field
        as="select"
        icon={<DollarSign size={16} />}
        label="Price range"
        options={[
          "Any price",
          "Up to $2M",
          "$2M – $5M",
          "$5M – $10M",
          "$10M+",
        ]}
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-4 md:px-6 text-sm font-medium text-cream transition-all duration-300 ease-out-expo hover:bg-brand-700 hover:gap-3"
      >
        <Search size={16} />
        Search
      </button>
    </form>
  );
}

type FieldProps = {
  icon: React.ReactNode;
  label: string;
  placeholder?: string;
  as?: "input" | "select";
  options?: string[];
};

function Field({ icon, label, placeholder, as = "input", options }: FieldProps) {
  return (
    <label className="group flex flex-col gap-1 rounded-xl px-4 py-3 transition-colors hover:bg-cream cursor-text">
      <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink/60">
        <span className="text-accent">{icon}</span>
        {label}
      </span>
      {as === "select" && options ? (
        <select
          className="bg-transparent text-sm font-medium text-ink outline-none cursor-pointer"
          defaultValue={options[0]}
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          className="bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink/40"
        />
      )}
    </label>
  );
}
