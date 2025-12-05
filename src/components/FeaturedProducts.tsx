import { Button } from "@/components/ui/button";
import dolly1 from "@/assets/dolly-1.jpg";
import dolly2 from "@/assets/dolly-2.jpg";
import handtruck from "@/assets/handtruck.jpg";
import platformTruck from "@/assets/platform-truck.jpg";
import caster from "@/assets/caster.jpg";
import pianoBoard from "@/assets/piano-board.jpg";
import applianceTruck from "@/assets/appliance-truck.jpg";

const products = [
  {
    id: 1,
    name: "Heavy Duty Moving Dolly",
    description: "Professional-grade moving dolly with pneumatic wheels for smooth transport.",
    sku: "AA-DLY-001",
    image: dolly1,
  },
  {
    id: 2,
    name: "Furniture Dolly with Carpet",
    description: "Carpeted surface dolly ideal for protecting delicate furniture during moves.",
    sku: "AA-FDL-002",
    image: dolly2,
  },
  {
    id: 3,
    name: "Convertible Hand Truck",
    description: "Versatile hand truck that converts from vertical to horizontal position.",
    sku: "AA-HT-003",
    image: handtruck,
  },
  {
    id: 4,
    name: "Platform Truck",
    description: "Large platform truck with ergonomic handle for heavy loads.",
    sku: "AA-PT-004",
    image: platformTruck,
  },
  {
    id: 5,
    name: "Heavy Duty Caster",
    description: "Industrial-grade swivel caster with brake for equipment mobility.",
    sku: "AA-CST-005",
    image: caster,
  },
  {
    id: 6,
    name: "Piano Board Mover",
    description: "Specialized board designed for safe piano and heavy furniture transport.",
    sku: "AA-PB-006",
    image: pianoBoard,
  },
  {
    id: 7,
    name: "Appliance Truck",
    description: "Heavy-duty appliance truck with straps for refrigerators and washers.",
    sku: "AA-APT-007",
    image: applianceTruck,
  },
  {
    id: 8,
    name: "Professional Dolly Set",
    description: "Complete set of professional moving dollies for comprehensive operations.",
    sku: "AA-SET-008",
    image: dolly1,
  },
];

const FeaturedProducts = () => {
  return (
    <section id="products" className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Quality Equipment
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-secondary mt-3 mb-6">
            FEATURED PRODUCTS
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover our most popular material handling solutions trusted by professionals
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-background rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Product Image */}
              <div className="relative h-56 overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-mono bg-secondary text-secondary-foreground px-2 py-1 rounded">
                    {product.sku}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="font-display text-xl text-secondary mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <Button variant="cta" size="sm" className="w-full" asChild>
                  <a href="#contact">Request Quote</a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <a href="#categories">View All Categories</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
