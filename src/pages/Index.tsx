import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Clients from "@/components/Clients";
import WhyJetsource from "@/components/WhyJetsource";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <Clients />
      <WhyJetsource />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Jetsource. All rights reserved.
          </p>
          <p className="text-sm mt-2 opacity-80">
            Registered in England & Wales
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
