import { useState, useEffect } from 'react';
import { Button, Image } from 'antd';
import './styles.scss';

import Logo from "../../assets/images/svgs/company_logo.svg"

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({ onLoginClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="navbar-logo-icon">
            <a
              href={"#home"}
              onClick={(e) => handleNavClick(e, "#home")}
            >
              <Image width={80} src={Logo} preview={false} />
            </a>
          </div>
          {/* <span className="navbar-logo-text">HOME</span> */}
        </div>

        <ul className={`navbar-links ${mobileMenuOpen ? 'navbar-links-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="navbar-links-login-mobile">
            <Button
              type="primary"
              onClick={() => {
                setMobileMenuOpen(false);
                onLoginClick();
              }}
              style={{ background: '#1B6CFC', borderColor: '#1B6CFC' }}
            >
              Login
            </Button>
          </li>
        </ul>

        <div className="navbar-actions">
          <Button
            type="primary"
            onClick={onLoginClick}
            className="navbar-login-btn"
            style={{ width: 150 }}
          >
            LOGIN
          </Button>
        </div>

        <button
          className={`navbar-hamburger ${mobileMenuOpen ? 'navbar-hamburger-open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
