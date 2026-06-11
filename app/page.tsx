import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Templates from "@/components/landing/Templates";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/layout/Footer";
export default function Home() {
  return (
    <main className="bg-[#09090B] text-white">

      <Navbar />

      <Hero />

      <Features />

     

      <Templates />

      <CTA />

      <Footer />

    </main>
  );
}