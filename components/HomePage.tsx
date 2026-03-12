import AgentShowcase from "@/components/AgentShowcase";
import CTA from "@/components/CTA";
import Customers from "@/components/Customers";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Navbar from "@/components/Navbar";
import ParticleField from "@/components/ParticleField";
import ProductSuite from "@/components/ProductSuite";
import Stats from "@/components/Stats";
import TrustedBy from "@/components/TrustedBy";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-obsidian-950 text-white">
      <ParticleField />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_25%_0%,rgba(82,227,255,0.08),transparent_24%),radial-gradient(circle_at_80%_18%,rgba(123,97,255,0.1),transparent_18%)]" />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <TrustedBy />
        <Stats />
        <ProductSuite />
        <AgentShowcase />
        <Industries />
        <Customers />
        <CTA />
      </div>
      <Footer />
    </div>
  );
}

