import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <span className="font-heading font-bold text-lg text-primary-foreground">E</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg block">Evidence Base</span>
                <span className="text-primary-foreground/60 text-xs block">Medical Diagnostic Centre</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Providing accurate, reliable, and affordable diagnostic services in Awka, Anambra State.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {["Home", "About", "Services", "Why Us", "Testimonials", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-primary-foreground/70 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                639F+H7P, Awka 420110, Anambra
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/70 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                0803 094 4737
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/70 text-sm">
                <Clock className="w-4 h-4 flex-shrink-0" />
                Mon – Sat: 8 AM – 6 PM
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Evidence Base Medical Diagnostic Centre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
