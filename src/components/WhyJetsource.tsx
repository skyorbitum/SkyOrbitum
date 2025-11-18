import { Rocket, Wrench, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Rocket,
    title: "Strategic Insight",
    description: "We understand aviation from the inside out.",
  },
  {
    icon: Wrench,
    title: "Flexible & Scalable",
    description: "From single operations to global projects.",
  },
  {
    icon: Lightbulb,
    title: "Tech-Driven Thinking",
    description: "We bridge the gap between flight and future.",
  },
];

const WhyJetsource = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Why Jetsource
          </h2>
          <div className="w-20 h-1 bg-accent rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-lg bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
                <value.icon className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                {value.title}
              </h3>
              <p className="text-lg text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJetsource;
