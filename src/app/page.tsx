import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Origin from "@/components/sections/Origin";
import Journey from "@/components/sections/Journey";
import Experience from "@/components/sections/Experience";
import SelectedWork from "@/components/sections/SelectedWork";
import ProjectArchive from "@/components/projects/ProjectArchive";
import CapabilityMap from "@/components/sections/CapabilityMap";
import Lab from "@/components/sections/Lab";
import Achievements from "@/components/sections/Achievements";
import Philosophy from "@/components/sections/Philosophy";
import Contact from "@/components/sections/Contact";
import InteractiveGridBackground from "@/components/ui/InteractiveGridBackground";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-accent/30 selection:text-white">
      <InteractiveGridBackground />
      <Navbar />
      
      <Hero />
      <Origin />
      <Journey />
      <Experience />
      
      <div id="work">
        <SelectedWork />
        <ProjectArchive />
      </div>
      
      <CapabilityMap />
      <Lab />
      <Achievements />
      <Philosophy />
      <Contact />
      
      <footer className="py-16 bg-background border-t border-border text-center relative z-10">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="flex flex-col items-center justify-center space-y-6">
            <h3 className="font-display font-bold text-2xl tracking-tight text-primary">VINAY<span className="text-accent">.</span></h3>
            
            <div className="font-mono text-xs text-secondary space-y-1">
              <p className="text-primary font-bold">NAIDU VINAY KUMAR REDDY</p>
              <p>B.Tech Information Technology</p>
              <p>Vishnu Institute of Technology</p>
              <p>Bhimavaram</p>
            </div>

            <div className="flex space-x-6 font-mono text-xs text-primary pt-4 border-t border-border/50 w-full max-w-xs justify-center">
              <a href="https://github.com/ViNaY-9490" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/vinay-kumar-reddy-naidu-356396263/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
              <a href="mailto:naiduvinaykumarreddy04@gmail.com" className="hover:text-accent transition-colors">Email</a>
            </div>

            <p className="font-mono text-[10px] text-secondary/50 pt-8">
              © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
