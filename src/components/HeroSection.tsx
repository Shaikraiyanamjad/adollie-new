import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-warehouse.jpg";
import dolly1 from "@/assets/dolly-1.jpg";
import dolly2 from "@/assets/dolly-2.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Industrial warehouse"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-fade-up">
            <div className="inline-block px-4 py-2 bg-gold/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-gold font-semibold text-sm tracking-wide">
                ESTABLISHED 1953 • 70+ YEARS OF EXCELLENCE
              </span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight mb-6">
              MANUFACTURING DOLLIES FOR THE{" "}
              <span className="text-gold">MOVING & STORAGE</span> INDUSTRY
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0">
              Premium Quality • USA Manufacturing • Custom Orders Available
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="xl" asChild>
                <a href="#products" className="group">
                  View Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:203-333-0106">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us: 203-333-0106
                </a>
              </Button>
            </div>
          </div>

          {/* Product Images */}
          <div className="hidden lg:flex items-center justify-center gap-6">
            <div 
              className="relative animate-fade-up" 
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-64 h-64 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-4 hover-lift">
                <img
                  src={dolly1}
                  alt="Industrial Moving Dolly"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>
            <div 
              className="relative mt-12 animate-fade-up" 
              style={{ animationDelay: "0.4s" }}
            >
              <div className="w-64 h-64 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-4 hover-lift">
                <img
                  src={dolly2}
                  alt="Furniture Dolly"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
