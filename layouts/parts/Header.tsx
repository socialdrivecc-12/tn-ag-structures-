import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Phone } from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
};

const navLinks: NavItem[] = [
{ label: 'Buildings', href: '/pricing' },
{ label: 'Gallery', href: '/gallery' },
{ label: 'About Us', href: '/about' },
{ label: 'Contact Us', href: '/contact' }];


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ background: 'hsl(var(--white))' }}>
      {/* ── Announcement bar (Troyer-style) ── */}
      <div style={{ background: 'hsl(var(--charcoal))' }}>
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <p className="text-xs font-medium" style={{ color: 'hsl(var(--white) / 0.75)' }}>TAEP Builds — We help Tennessee farmers maximize their cost-share reimbursement. <a className="underline font-semibold" href="/pricing" data-discover="true" style={{ color: 'rgb(247, 150, 37)' }}>Learn More</a>




          </p>
          <a
            href="tel:9312776349"
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold shrink-0"
            style={{ color: "#f07b28" }}>
            
            <Phone className="w-3 h-3" />
            931-277-6349
          </a>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div
        className="transition-all duration-300"
        style={{ boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.10)' : '0 1px 0 hsl(var(--border-subtle))' }}>
        
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 min-w-0">
            <img
              src="/airo-assets/images/logo/horizontal"
              alt="Tennessee AG Structures"
              className="block h-auto max-h-14 md:max-h-16 w-auto max-w-full object-contain self-center cursor-pointer"
              onClick={handleLogoClick}
              width={360}
              height={64} />
            
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className="relative flex items-center px-4 py-2 text-sm font-medium tracking-wide rounded transition-colors duration-200 group"
                  style={{ color: isActive ? 'hsl(var(--primary))' : 'hsl(var(--foreground))' }}>
                  
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`
                    }
                    style={{ background: 'hsl(var(--primary))' }} />
                  
                </Link>);

            })}

            <a
              href="tel:9312776349"
              className="ml-3 px-5 py-2.5 text-sm font-bold tracking-wide rounded transition-all duration-200 hover:brightness-110"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              
              Call Now — 931-277-6349
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}>
            
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              style={{ background: 'hsl(var(--foreground))' }} />
            
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
              style={{ background: 'hsl(var(--foreground))' }} />
            
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              style={{ background: 'hsl(var(--foreground))' }} />
            
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen &&
      <nav
        aria-label="Mobile navigation"
        className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-1 border-t"
        style={{ background: 'hsl(var(--white))', borderColor: 'hsl(var(--border-subtle))' }}>
        
          {navLinks.map((link) =>
        <Link
          key={link.label}
          to={link.href}
          className="block text-base font-medium py-3 border-b transition-colors"
          style={{ color: 'hsl(var(--foreground))', borderColor: 'hsl(var(--border))' }}>
          
              {link.label}
            </Link>
        )}
          <a
          href="tel:9312776349"
          className="mt-3 px-5 py-3 text-sm font-bold tracking-wide text-center rounded transition-all duration-200 hover:brightness-110"
          style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
          
            Call Now — 931-277-6349
          </a>
        </nav>
      }
    </header>);

}