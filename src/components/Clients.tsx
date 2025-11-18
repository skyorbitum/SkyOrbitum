import { Building2, Plane, Package2, MapPin, Cpu, Globe } from "lucide-react";

const industries = [
  { icon: Plane, label: "Private Jet Operators" },
  { icon: Plane, label: "Helicopter & Charter Services" },
  { icon: Package2, label: "Cargo Airlines" },
  { icon: MapPin, label: "Airport Service Providers" },
  { icon: Cpu, label: "Aviation Tech Startups" },
  { icon: Globe, label: "NGOs and Government Aviation" },
];

const Clients = () => {
  return (
    <section id="clients" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Who We Serve
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-7xl mx-auto mb-12">
          {industries.map((industry, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-lg bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <industry.icon className="w-8 h-8 text-accent" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                {industry.label}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xl md:text-2xl text-primary font-light italic max-w-3xl mx-auto">
            "From runways to remote airstrips, we support aviation anywhere it happens."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Clients;
