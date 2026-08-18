import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Identity from "@/components/sections/Identity";
import CapabilityMap from "@/components/sections/CapabilityMap";
import SelectedWork from "@/components/sections/SelectedWork";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import CustomCursor from "@/components/ui/CustomCursor";
import DigitalDNABackground from "@/components/ui/DigitalDNABackground";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-accent/30 selection:text-white">
      <CustomCursor />
      <DigitalDNABackground />
      <Navbar />
      
      <Hero />
      <Identity />
      <CapabilityMap />
      <SelectedWork />
      <Experience />
      <Achievements />
      <Contact />
      
      <footer className="py-8 border-t border-border text-center">
        <p className="font-mono text-xs text-secondary">
          © {new Date().getFullYear()} DESIGNED & BUILT WITH INTENT.
        </p>
      </footer>
    </main>
  );
}
