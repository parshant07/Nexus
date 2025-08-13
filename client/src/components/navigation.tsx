import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 neumorphism bg-nexus-surface/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 neumorphism rounded-lg flex items-center justify-center">
              <span className="text-nexus-primary font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-semibold text-nexus-text">Nexus App Developers</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("showcase")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              Showcase
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-nexus-text hover:text-nexus-primary transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="neumorphism-button text-nexus-primary px-4 py-2 rounded-lg font-medium"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-nexus-text"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 neumorphism-inset bg-nexus-surface">
            <button
              onClick={() => scrollToSection("home")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("showcase")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              Showcase
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="block px-3 py-2 hover:text-nexus-primary w-full text-left text-nexus-text"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block px-3 py-2 neumorphism-button text-nexus-primary rounded-lg mx-3 text-center"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
