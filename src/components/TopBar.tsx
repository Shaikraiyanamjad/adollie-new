import { Phone } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-brown-dark text-primary-foreground py-2 px-4">
      <div className="container mx-auto flex justify-end items-center">
        <a 
          href="tel:203-333-0106" 
          className="flex items-center gap-2 text-sm hover:text-gold transition-colors duration-300"
        >
          <Phone className="h-4 w-4" />
          <span className="font-medium">203-333-0106</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;
