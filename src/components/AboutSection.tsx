import { Shield, Factory, Truck, Settings } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Durable Materials",
    description: "Built to last with premium-grade steel and industrial components",
  },
  {
    icon: Factory,
    title: "USA Manufacturing",
    description: "Proudly made in America with strict quality standards",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick turnaround times to keep your operations running",
  },
  {
    icon: Settings,
    title: "Custom Orders",
    description: "Tailored solutions to meet your specific requirements",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Our Legacy
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-secondary mt-3 mb-6">
            ABOUT ADAMS ASSOCIATES
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            With over <strong className="text-foreground">70 years of experience</strong>, 
            Adams Associates has been a trusted name in manufacturing high-quality 
            dollies, furniture equipment, casters, and moving tools. Our products 
            serve moving companies, warehouses, logistics providers, and restoration firms 
            across the nation.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mt-16">
          <h3 className="font-display text-2xl md:text-3xl text-center text-secondary mb-12">
            WHY CHOOSE US
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-background rounded-xl p-6 md:p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h4 className="font-display text-xl text-secondary mb-2">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: "70+", label: "Years Experience" },
            { value: "500+", label: "Products" },
            { value: "1000+", label: "Happy Clients" },
            { value: "24", label: "Product Categories" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
