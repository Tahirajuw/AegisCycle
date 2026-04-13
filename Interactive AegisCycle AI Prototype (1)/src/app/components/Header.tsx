import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import logoImage from 'figma:asset/2c342cc0bccd2a1300f4385eb96898772fda95da.png';

export function Header() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A1F44]/95 backdrop-blur-sm border-b border-[#00B3B3]/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00B3B3] to-[#0A1F44] flex items-center justify-center group-hover:scale-110 transition-transform">
              <img src={logoImage} alt="Logo" className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-lg">AegisCycle AI</div>
              <div className="text-xs text-[#00B3B3]">Secure SDLC</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg transition-all ${
                  isActive(link.path)
                    ? 'bg-[#00B3B3]/20 text-[#00B3B3]'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <div className="flex items-center gap-3">
              <Button 
                asChild
                variant="outline"
                className="border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
              >
                <Link to="/signup">
                  Signup
                </Link>
              </Button>
              <Button 
                asChild
                className="bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 hover:from-[#00B3B3]/90 hover:to-[#00B3B3]/70 text-white border-0"
              >
                <Link to={isAuthenticated ? "/admin-dashboard" : "/login"}>
                  {isAuthenticated ? 'Dashboard' : 'Login'}
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[#00B3B3]/20">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive(link.path)
                      ? 'bg-[#00B3B3]/20 text-[#00B3B3]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button 
                asChild
                variant="outline"
                className="mt-2 border-[#00B3B3]/50 text-[#00B3B3] hover:bg-[#00B3B3]/10"
              >
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                  Signup
                </Link>
              </Button>
              <Button 
                asChild
                className="mt-2 bg-gradient-to-r from-[#00B3B3] to-[#00B3B3]/80 text-white border-0"
              >
                <Link to={isAuthenticated ? "/admin-dashboard" : "/login"} onClick={() => setMobileMenuOpen(false)}>
                  {isAuthenticated ? 'Dashboard' : 'Login'}
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}