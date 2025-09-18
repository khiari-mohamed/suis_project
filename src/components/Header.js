import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiBriefcase, FiFileText, FiMapPin, FiInfo } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/" style={{ transition: 'transform 0.3s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <img src="/logo.webp" alt="SwissJobs" className="logo-image" />
            </Link>
          </div>

          <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/candidat" className="nav-link">
              <FiUser />
              <span>Espace Candidat</span>
            </Link>
            <Link to="/societe" className="nav-link">
              <FiBriefcase />
              <span>Espace Société</span>
            </Link>
            <Link to="/actualites" className="nav-link">
              <FiFileText />
              <span>Actualités</span>
            </Link>
            <Link to="/vie-suisse" className="nav-link">
              <FiMapPin />
              <span>Vie en Suisse</span>
            </Link>
            <Link to="/apropos" className="nav-link">
              <FiInfo />
              <span>À Propos</span>
            </Link>
          </nav>

          <div className="header-actions">
            <Link to="/login" className="login-btn">
              <FiUser />
            </Link>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;