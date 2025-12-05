import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Categories", href: "#categories" },
  { name: "Contact", href: "#contact" },
];

const productLinks = [
  "Dollies",
  "Casters",
  "Hand Trucks",
  "Platform Trucks",
  "Piano Boards",
  "Furniture Pads",
];

const Footer = () => {
  return (
    <footer className="bg-brown-dark text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl mb-4">
              ADAMS ASSOCIATES
            </h3>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              Manufacturing high-quality moving dollies and material handling 
              equipment since 1953. Trusted by professionals nationwide.
            </p>
            <div className="flex items-center gap-2 text-gold">
              <span className="text-sm font-semibold">EST. 1953</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-4 text-gold">
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-lg mb-4 text-gold">
              PRODUCTS
            </h4>
            <ul className="space-y-3">
              {productLinks.map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-primary-foreground/70 hover:text-gold transition-colors"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg mb-4 text-gold">
              CONTACT US
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:203-333-0106"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  203-333-0106
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@adamsassociates.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  info@adamsassociates.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>
                  123 Industrial Way<br />
                  Bridgeport, CT 06604
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Adams Associates. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-sm">
              Website Designed By{" "}
              <span className="text-gold font-medium">Raiyan Cmax</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
