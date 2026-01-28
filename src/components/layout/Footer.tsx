import { Link } from "react-router-dom";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/90 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl">🧸</span>
              </div>
              <span className="text-xl font-heading font-bold text-primary">
                MINOSHOP
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Your child's happy place. Premium toys, adorable clothes, and baby care essentials – all in one magical store.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100077163736522"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-background">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "Shop All", path: "/shop" },
                { name: "Toys", path: "/toys" },
                { name: "Baby Care", path: "/baby-care" },
                { name: "Clothes", path: "/clothes" },
                { name: "About Us", path: "/about" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-background">Customer Service</h4>
            <ul className="space-y-2">
              {["Contact Us", "FAQ", "Shipping Info", "Returns", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <Link
                    to="/contact"
                    className="text-background/70 hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-lg text-background">Visit Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span>PHGR+7VF, C100e, M'saken, Tunisia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="w-5 h-5 shrink-0 text-primary" />
                <span>+216 XX XXX XXX</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="w-5 h-5 shrink-0 text-primary" />
                <span>hello@minoshop.tn</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10 text-center">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Minoshop. All rights reserved. Made with 💕 for your little ones.
          </p>
        </div>
      </div>
    </footer>
  );
}
