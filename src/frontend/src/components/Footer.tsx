import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'plasma-shoes';

  return (
    <footer className="bg-accent text-accent-foreground border-t-4 border-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl mb-4 text-primary">PLASMA</h3>
            <p className="text-accent-foreground/80">
              Step into the future with cutting-edge footwear designed for the modern athlete.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/catalogue" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  Catalogue
                </a>
              </li>
              <li>
                <a href="/contact" className="text-accent-foreground/80 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl mb-4">Get in Touch</h4>
            <p className="text-accent-foreground/80">
              Questions? We'd love to hear from you.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-accent-foreground/20 text-center text-sm text-accent-foreground/70">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <span>© {currentYear} Plasma Shoes. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Built with <Heart size={14} className="text-primary fill-primary" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

