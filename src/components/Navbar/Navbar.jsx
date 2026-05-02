import React, { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);

  function toggleMenu() {
    setOpen(!open);
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="nav-inner">

        <a href="#hero" className="nav-logo">
          MV<span>1</span>
        </a>

        <div className="nav-links desktop">
          <div><a href="#about">About</a></div>
          <div><a href="#career">Career</a></div>
          <div><a href="#gallery">Gallery</a></div>
          <div><a href="#titles">Titles</a></div>
          <div><a href="#social">Follow</a></div>
        </div>

        <button className="nav-toggle" onClick={toggleMenu}>
          <span />
          <span />
          <span />
        </button>

      </div>

      {open && (
        <div className="nav-dropdown">
          <div><a href="#about" onClick={closeMenu}>About</a></div>
          <div><a href="#career" onClick={closeMenu}>Career</a></div>
          <div><a href="#gallery" onClick={closeMenu}>Gallery</a></div>
          <div><a href="#titles" onClick={closeMenu}>Titles</a></div>
          <div><a href="#social" onClick={closeMenu}>Follow</a></div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;