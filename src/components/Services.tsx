import { Plane, Wifi, Package, Settings, Laptop, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Plane,
    title: "Aviation Operations",
    description: "SOPs, route planning, startup support",
  },
  {
    icon: Wifi,
    title: "Charter & Rotary Advisory",
    description: "Light aircraft and heli logistics",
  },
  {
    icon: Package,
    title: "Cargo & Logistics",
    description: "Air freight project and process consulting",
  },
  {
    icon: Settings,
    title: "General Aviation Support",
    description: "FBO & permit support, admin",
  },
  {
    icon: Laptop,
    title: "Aviation Tech Advisory",
    description: "Tools, workflows, and digital transformation",
  },
  {
    icon: FileText,
    title: "Strategic Consulting",
    description: "Long-term planning and optimization",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive aviation solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
