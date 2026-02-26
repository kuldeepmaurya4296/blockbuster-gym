import { Link } from "react-router-dom";
import { Instagram, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src="/logo.jpg" alt="Blockbusters Gym" className="h-16 w-auto" />
            </Link>
            <p className="text-muted-foreground text-sm">
              Transform your fitness - faster than ever - at Blockbusters Gym, Indore.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-wider text-foreground mb-3">QUICK LINKS</h4>
            <div className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Packages", href: "/packages" },
                { label: "Trainers", href: "/trainers" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-sm tracking-wider text-foreground mb-3">FOLLOW US</h4>
            <div className="flex gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
              <MapPin size={14} className="text-primary" />
              Blockbusters Gym, Kanadia Rd, Telephone Nagar, Indore, MP 452018
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
              <Phone size={14} className="text-primary" />
              <a href="tel:+919425311289" className="hover:text-primary transition-colors">+91 94253 11289</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Blockbusters Gym. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
