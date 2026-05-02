import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="wrapper">

        <div className="footer-inner">

          <a href="#hero" className="footer-logo">
            MV<span>1</span>
          </a>

          <nav aria-label="Footer navigation">
            <div className="footer-links">
              <div><a href="#about">About</a></div>
              <div><a href="#career">Career</a></div>
              <div><a href="#gallery">Gallery</a></div>
              <div><a href="#titles">Titles</a></div>
              <div><a href="#social">Follow</a></div>
            </div>
          </nav>

          <p className="footer-copy">© 2025 Max Verstappen Fan Page</p>

        </div>

        <p className="footer-tagline">Netherlands · Oracle Red Bull Racing · #1</p>

      </div>
    </footer>
  );
}

export default Footer;