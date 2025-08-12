import { siteConfig } from '@/config/site';

interface NavbarProps {
  onRegisterClick: () => void;
}

export function Navbar({ onRegisterClick }: NavbarProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = (e.currentTarget.getAttribute('href') || '').replace('/', '');
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter out register from nav items since we'll use modal
  const navItems = siteConfig.nav.filter(n => n.id !== 'register');

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border">
      <nav className="container relative flex items-center py-3">
        {/* Logo - positioned absolutely to left */}
        <a
          href="#hero"
          onClick={handleClick}
          className="absolute left-4 font-decorative text-xl tracking-wide hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          style={{ color: '#FF1800' }}
        >
          MISSION VEERANGANA
        </a>
        
        {/* Centered navigation */}
        <ul className="hidden md:flex gap-6 text-sm mx-auto">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={handleClick}
                className="story-link text-foreground/90 hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        
        {/* Register button - positioned absolutely to right */}
        <button
          onClick={onRegisterClick}
          className="absolute right-4 inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevate)] hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          style={{ backgroundColor: '#FF1800' }}
        >
          Register
        </button>
      </nav>
    </header>
  );
}