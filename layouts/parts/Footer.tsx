import { Link } from 'react-router';
import { MapPin, Phone } from 'lucide-react';

const navLinks = [
{ label: 'Home', href: '/' },
{ label: 'Pricing', href: '/pricing' },
{ label: 'Gallery', href: '/gallery' },
{ label: 'About', href: '/about' },
{ label: 'Contact', href: '/contact' }];


export default function Footer() {
  return (
    <footer
      className="text-white/80"
      style={{ background: 'hsl(var(--charcoal))' }}>
      
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand column */}
        <div className="flex flex-col gap-5">
          <Link to="/" className="inline-block">
            <img
              src="/airo-assets/images/logo/horizontal"
              alt="Tennessee AG Structures"
              className="block h-auto max-h-14 w-auto max-w-full object-contain self-center"
              width={280}
              height={56} />
            
          </Link>
          <p className="text-sm leading-relaxed text-white/60 max-w-xs">Handcrafted barns and agricultural structures built for Tennessee land. Proudly serving the state of Tennessee.

          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3
            className="text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ color: 'hsl(var(--primary))' }}>
            
            Navigation
          </h3>
          <nav aria-label="Footer links" className="flex flex-col gap-3">
            {navLinks.map((link) =>
            <Link
              key={link.href}
              to={link.href}
              className="text-sm text-white/70 hover:text-white transition-colors duration-200">
              
                {link.label}
              </Link>
            )}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3
            className="text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ color: 'hsl(var(--primary))' }}>
            
            Contact Us
          </h3>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-sm text-white/70">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'hsl(var(--primary))' }} />
              <span>
                157 Lantana Rd
                <span className="block">Crossville, TN</span>
              </span>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/70">
              <Phone className="w-4 h-4 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
              <a href="tel:9312776349" className="hover:text-white transition-colors">931-277-6349</a>
            </li>
            


            
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Tennessee AG Structures. All rights reserved.</span>
          <span>Crossville, TN · Built tough for Tennessee land.</span>
        </div>
      </div>
    </footer>);
}