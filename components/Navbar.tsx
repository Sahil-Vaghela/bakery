
import React, { useState } from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', value: Page.Home },
    { label: 'Items', value: Page.Items },
    { label: 'About', value: Page.About },
    { label: 'Contact', value: Page.Contact },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-bakery-soft shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate(Page.Home)}>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-bakery-brown rounded-full flex items-center justify-center text-white font-serif text-xl italic">
                B
              </div>
              <span className="text-2xl font-serif font-bold text-bakery-chocolate tracking-tight">
                BCA Bakery Wala
              </span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onNavigate(link.value)}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  currentPage === link.value 
                    ? 'text-bakery-brown border-b-2 border-bakery-brown' 
                    : 'text-gray-500 hover:text-bakery-brown'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => onNavigate(Page.Items)}
              className="bg-bakery-brown text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-bakery-chocolate transition-all transform hover:-translate-y-0.5"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-bakery-brown focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-bakery-soft animate-fade-in-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onNavigate(link.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentPage === link.value 
                    ? 'bg-bakery-cream text-bakery-brown' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-bakery-brown'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
