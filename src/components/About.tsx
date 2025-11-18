const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image/Visual Side */}
          <div className="relative h-96 md:h-full min-h-[400px] rounded-lg overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <svg className="w-16 h-16 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-2xl font-semibold text-primary">Registered in the UK</p>
                <p className="text-lg text-muted-foreground mt-2">Operating Globally</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              About Jetsource
            </h2>
            <div className="w-20 h-1 bg-accent rounded-full" />
            <p className="text-lg text-foreground leading-relaxed">
              Jetsource is a boutique aviation consulting firm delivering operational and strategic expertise across the global aviation ecosystem.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              From executive jet operations to complex cargo logistics and rotorcraft support, we deliver tailored, tech-savvy solutions to help you fly smarter.
            </p>
            <p className="text-lg font-semibold text-accent">
              Registered in the UK, operating globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
