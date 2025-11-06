import React, { useState, useEffect } from 'react';
import '../ComponentsCSS/Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">
        <Link to="/"><img className='img-fluid' src="./Images/logo.png" alt="" /></Link>
      </div>
      <div className="right-section">
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link className='links' to="/" onClick={closeMenu}>Home</Link>
          <Link className='links' to="/about" onClick={closeMenu}>About</Link>
          <Link className='links' to="/team" onClick={closeMenu}>Team</Link>
          <Link className='links' to="/services" onClick={closeMenu}>Services</Link>
          <Link className='links' to="/contact" onClick={closeMenu}>Contact</Link>
          <Link to="/contact" ><button className="get-started">Get Started</button></Link>
        </div>
        <div className={`menu-icon ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <div className="bar bar1"></div>
          <div className="bar bar2"></div>
          <div className="bar bar3"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
