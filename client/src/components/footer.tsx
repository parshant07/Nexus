import { Link } from "wouter";
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-nexus-surface border-t border-nexus-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="logo-3d">
                <svg viewBox="0 0 40 40" width="40" height="40">
                  <defs>
                    <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0EA5E9" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#1E40AF" />
                    </linearGradient>
                    <linearGradient id="footerLogoHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <circle cx="20" cy="20" r="18" fill="url(#footerLogoGradient)"/>
                  <circle cx="20" cy="20" r="18" fill="url(#footerLogoHighlight)"/>
                  <path d="M12 20 L20 12 L28 20 L20 28 Z" fill="#FFFFFF" opacity="0.9"/>
                  <circle cx="20" cy="20" r="4" fill="#1E40AF"/>
                </svg>
              </div>
              <div>
                <div className="text-xl font-bold text-nexus-text">Nexus App Developers</div>
                <div className="text-sm text-nexus-text-light">AI-Native Software Solutions</div>
              </div>
            </Link>
            <p className="text-nexus-text-light mb-6 max-w-md">
              We create innovative software solutions powered by artificial intelligence to help businesses thrive in the digital age.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 icon-container-3d rounded-lg flex items-center justify-center">
                <Twitter className="w-5 h-5 text-nexus-primary" />
              </a>
              <a href="#" className="w-10 h-10 icon-container-3d rounded-lg flex items-center justify-center">
                <Linkedin className="w-5 h-5 text-nexus-primary" />
              </a>
              <a href="#" className="w-10 h-10 icon-container-3d rounded-lg flex items-center justify-center">
                <Github className="w-5 h-5 text-nexus-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-nexus-text mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-nexus-text-light hover:text-nexus-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-nexus-text-light hover:text-nexus-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-nexus-text-light hover:text-nexus-primary transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-nexus-text-light hover:text-nexus-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-nexus-text mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-nexus-primary mt-0.5 flex-shrink-0" />
                <div className="text-nexus-text-light text-sm">
                  123 Innovation Drive<br />
                  Tech Valley, CA 94043<br />
                  United States
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-nexus-primary flex-shrink-0" />
                <span className="text-nexus-text-light text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-nexus-primary flex-shrink-0" />
                <span className="text-nexus-text-light text-sm">hello@nexusappdev.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-nexus-border/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-nexus-text-light text-sm">
              © 2025 Nexus App Developers. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-nexus-text-light">
              <a href="#" className="hover:text-nexus-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-nexus-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-nexus-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}