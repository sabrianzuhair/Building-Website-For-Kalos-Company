import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail } from 'lucide-react';
import { BRAND_EMAIL } from '@/config/kalosConfig.js';
function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-secondary text-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="text-3xl font-bold text-primary" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              Kalos
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-prose">
              Premium Fashion with Enduring Style and Quality
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider">Navigation</span>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/" className="text-sm hover:text-primary transition-colors duration-300">
                Home
              </Link>
              <Link to="/shop" className="text-sm hover:text-primary transition-colors duration-300">
                Shop
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider">Follow Us</span>
            <div className="mt-4 flex gap-4">
              <a href="https://www.instagram.com/kalosdistrict?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors duration-300" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-center">
            © {currentYear} Kalos. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
}
export default Footer;