import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";   // ←
import Approach from "@/components/Approach";
import Blog from "@/components/Blog";
import Careers from "@/components/Careers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyContactButton from "@/components/StickyContactButton";

export default function Home() {
  return (
    <main className="bg-paper">
      <Navbar />
      <Hero />
      <Services />
       <Team />       
      <Approach />
      <Blog />
      <Careers />
      <Contact />
      <Footer />
      <StickyContactButton/>
    </main>
  );
}
