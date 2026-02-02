import { Instagram, Linkedin, Phone, MapPin } from 'lucide-react';
import logo from '@/assets/logo_transparent.png';

const footerLinks = [
  { href: '#home', label: 'Home' },
  { href: '#products', label: 'Products' },
  { href: '#story', label: 'Our Story' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  { href: '#', icon: Instagram, label: 'Instagram' },
  { href: '#', icon: Phone, label: 'WhatsApp' },
  { href: '#', icon: Linkedin, label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center mb-4">
              <img src={logo} alt="Elvanta Spices" className="h-16 w-auto brightness-0 invert" />
            </a>
            <p className="text-primary-foreground/70 leading-relaxed max-w-sm">
              Bringing nature's finest flavors directly to your kitchen. 
              Premium spices sourced with care, delivered with love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-foreground/10 text-primary-foreground/80 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Our Locations</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin size={16} />
                <span>🇮🇳 India</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin size={16} />
                <span>🇨🇦 Canada</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10">
          <p className="text-center text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Elvanta Spices — Pure by Nature
          </p>
        </div>
      </div>
    </footer>
  );
}
