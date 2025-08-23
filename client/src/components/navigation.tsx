import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-nexus-bg/90 backdrop-blur-lg border-b border-nexus-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="logo-3d">
              <svg viewBox="0 0 40 40" width="40" height="40">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0EA5E9" />
                    <stop offset="50%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1E40AF" />
                  </linearGradient>
                  <linearGradient id="logoHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
                  </linearGradient>
                  <filter id="logoShadow">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0EA5E9" floodOpacity="0.3"/>
                  </filter>
                </defs>
                <circle cx="20" cy="20" r="18" fill="url(#logoGradient)" filter="url(#logoShadow)"/>
                <circle cx="20" cy="20" r="18" fill="url(#logoHighlight)"/>
                <path d="M12 20 L20 12 L28 20 L20 28 Z" fill="#FFFFFF" opacity="0.9"/>
                <circle cx="20" cy="20" r="4" fill="#1E40AF"/>
              </svg>
            </div>
            <div>
              <div className="text-xl font-bold text-nexus-text">Nexus</div>
              <div className="text-xs text-nexus-text-light -mt-1">App Developers</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-nexus-primary"
                    : "text-nexus-text-light hover:text-nexus-primary"
                }`}
                onClick={(e) => {
                  // Ensure we navigate to the page, not scroll to sections
                  e.preventDefault();
                  window.location.href = link.href;
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-nexus-primary text-white px-6 py-2 rounded-lg hover:bg-nexus-primary-light transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-nexus-text hover:bg-nexus-surface transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-nexus-border/50">
            <div className="space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block text-sm font-medium transition-colors ${
                    location === link.href
                      ? "text-nexus-primary"
                      : "text-nexus-text-light hover:text-nexus-primary"
                  }`}
                  onClick={(e) => {
                    // Ensure we navigate to the page, not scroll to sections
                    e.preventDefault();
                    window.location.href = link.href;
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="inline-block bg-nexus-primary text-white px-6 py-2 rounded-lg hover:bg-nexus-primary-light transition-colors mt-4"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}