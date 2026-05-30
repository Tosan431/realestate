import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ListingsGrid from "@/components/ListingsGrid";
import StatsCounter from "@/components/StatsCounter";
import About from "@/components/About";
import AgentsGrid from "@/components/AgentsGrid";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <ListingsGrid />
      <StatsCounter />
      <About />
      <AgentsGrid />
      <TestimonialSlider />
      <CTASection />
      <Footer />
    </main>
  );
}
