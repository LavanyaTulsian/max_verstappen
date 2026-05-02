import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <header id="hero" className="race-hero">

      <span className="race-hero__number" aria-hidden="true">1</span>

      <p className="race-hero__country">Netherlands · Formula 1</p>

      <h1 className="race-hero__name">MAX</h1>
      <h1 className="race-hero__lastname">VERSTAPPEN</h1>

      <p className="race-hero__desc">Driver · Oracle Red Bull Racing · #1</p>

      <div className="race-hero__btns">
        <a href="#career" className="btn-red">
          View Career
        </a>
        <a href="#about" className="btn-ghost">
          Read Bio
        </a>
      </div>

    </header>
  );
}

export default Hero;
