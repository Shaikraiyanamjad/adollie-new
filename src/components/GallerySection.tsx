import heroImage from "@/assets/hero-warehouse.jpg";
import dolly1 from "@/assets/dolly-1.jpg";
import dolly2 from "@/assets/dolly-2.jpg";
import platformTruck from "@/assets/platform-truck.jpg";
import pianoBoard from "@/assets/piano-board.jpg";
import applianceTruck from "@/assets/appliance-truck.jpg";

const galleryImages = [
  { src: heroImage, alt: "Industrial Warehouse", span: "col-span-2 row-span-2" },
  { src: dolly1, alt: "Moving Dolly", span: "" },
  { src: dolly2, alt: "Furniture Dolly", span: "" },
  { src: platformTruck, alt: "Platform Truck", span: "" },
  { src: pianoBoard, alt: "Piano Board", span: "" },
  { src: applianceTruck, alt: "Appliance Truck", span: "col-span-2" },
];

const GallerySection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold tracking-wide uppercase text-sm">
            See Our Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-secondary-foreground mt-3 mb-6">
            PRODUCT GALLERY
          </h2>
          <p className="text-secondary-foreground/70 text-lg">
            A glimpse into our manufacturing excellence and product range
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg group ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover min-h-[200px] group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-brown-dark/0 group-hover:bg-brown-dark/60 transition-colors duration-300 flex items-center justify-center">
                <span className="text-primary-foreground font-display text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
