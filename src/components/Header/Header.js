import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <span className="logo-text">WHICH MANUKA IS FOR ME?</span>
            <img className='logo-img' src="/new_zealand_honey_logo.png" alt="New Zealand Honey Co." />
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-links">
              <li><a className="nav-link" href="/shop">Shop</a></li>
              <li><a className="nav-link" href="/explore">Explore</a></li>
              <img className='logo-imgs' src="/new_zealand_honey_logo.png" alt="New Zealand Honey Co." />
              <li><a className="nav-link" href="/about">About</a></li>
              <li><a className="nav-link" href="/rewards">Rewards</a></li>
              <li><a className="nav-link" href="/contact">Contact</a></li>
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <button className="search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
            <button className="user-btn" aria-label="User Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
            <button className="cart-btn" aria-label="Shopping Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                <circle cx="19" cy="21" r="1" stroke="currentColor" strokeWidth="2"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="mobile-menu-btn"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="mobile-nav-links">
            <li><a className="mobile-nav-link" href="/shop">Shop</a></li>
            <li><a className="mobile-nav-link" href="/explore">Explore</a></li>            
            <li><a className="mobile-nav-link" href="/about">About</a></li>
            <li><a className="mobile-nav-link" href="/rewards">Rewards</a></li>
            <li><a className="mobile-nav-link" href="/contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;