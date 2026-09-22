import { Heart, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Lenity Hearts International</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                A community-focused organisation working alongside local people to create practical,
                locally driven solutions. We Rise by Lifting Others.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                    <a href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                    <a href="/programs" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    Our Programs
                  </a>
                </li>
                <li>
                    <a href="/media" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                      Updates
                  </a>
                </li>
                <li>
                    <a href="/get-involved" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    Get Involved
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/80">
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                   <a href="mailto:lenityheartsinternational@gmail.com" className="hover:text-primary-foreground transition-colors break-all">
                    lenityheartsinternational@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                   <a href="tel:+256784686120" className="hover:text-primary-foreground transition-colors">
                    +256 784 686 120
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                   <a href="tel:+256759489853" className="hover:text-primary-foreground transition-colors">
                    +256 759 489 853
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 text-center">
            <p className="text-primary-foreground/70 text-sm flex flex-wrap items-center justify-center gap-2">
              © 2026 Lenity Hearts International. Made with{" "}
              <Heart className="w-4 h-4 text-accent fill-accent" /> for communities.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
