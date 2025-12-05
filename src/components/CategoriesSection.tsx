import { 
  Box, 
  Circle, 
  Link2, 
  Layers, 
  Truck, 
  Music, 
  Package, 
  ArrowLeftRight,
  Move,
  Armchair,
  Weight,
  Film,
  Square,
  LayoutGrid,
  Minus,
  Frame,
  ArrowUpDown,
  Wrench,
  Grip,
  Settings,
  Ribbon,
  PanelTop,
  Scale,
  ShoppingCart,
  Grid3X3
} from "lucide-react";

const categories = [
  { name: "Dollies", icon: Box },
  { name: "Casters", icon: Circle },
  { name: "Cargo Restraint Systems", icon: Link2 },
  { name: "Furniture Pads", icon: Layers },
  { name: "Appliance Trucks", icon: Truck },
  { name: "Piano Boards", icon: Music },
  { name: "Bins", icon: Package },
  { name: "Convertible Handtrucks", icon: ArrowLeftRight },
  { name: "Panel Movers", icon: Move },
  { name: "Desk Movers", icon: Armchair },
  { name: "Rol-A-Lift", icon: Weight },
  { name: "Stretch Film", icon: Film },
  { name: "Dockplates", icon: Square },
  { name: "Platform Trucks", icon: LayoutGrid },
  { name: "J Bars", icon: Minus },
  { name: "A-Frame & Masonite", icon: Frame },
  { name: "Ramps", icon: ArrowUpDown },
  { name: "Dockboards", icon: PanelTop },
  { name: "Aluminum Handtrucks", icon: Wrench },
  { name: "Miscellaneous Items", icon: Grid3X3 },
  { name: "Webbing", icon: Ribbon },
  { name: "Furniture Skates", icon: Settings },
  { name: "Rubber Bands", icon: Grip },
  { name: "Steel Handtrucks", icon: ShoppingCart },
  { name: "Pallet Trucks", icon: Scale },
];

const CategoriesSection = () => {
  return (
    <section id="categories" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold tracking-wide uppercase text-sm">
            Browse Our Selection
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-secondary mt-3 mb-6">
            PRODUCT CATEGORIES
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our comprehensive range of material handling equipment
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <a
              key={category.name}
              href="#contact"
              className="group flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                <category.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                {category.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
