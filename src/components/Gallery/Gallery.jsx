import React from 'react';
import './Gallery.css';

function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="wrapper">

        <span className="section-tag">Gallery</span>
        <h2 className="section-title">
          Behind the <span className="orange-text">Helmet</span>
        </h2>

        <div className="gallery-grid">

          <figure className="gallery-card">
            <p className="gallery-icon">🏁</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Race</p>
              <p className="gallery-caption">First F1 Win — Spain 2016</p>
            </figcaption>
          </figure>

          <figure className="gallery-card">
            <p className="gallery-icon">🏆</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Champion</p>
              <p className="gallery-caption">Abu Dhabi 2021 — Title Lap</p>
            </figcaption>
          </figure>

          <figure className="gallery-card">
            <p className="gallery-icon">🇳🇱</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Race</p>
              <p className="gallery-caption">Zandvoort Home Race 2022</p>
            </figcaption>
          </figure>

          <figure className="gallery-card">
            <p className="gallery-icon">📊</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Record</p>
              <p className="gallery-caption">2023 — 19 Wins Season</p>
            </figcaption>
          </figure>

          <figure className="gallery-card">
            <p className="gallery-icon">🪖</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Personal</p>
              <p className="gallery-caption">Helmet Collection</p>
            </figcaption>
          </figure>

          <figure className="gallery-card">
            <p className="gallery-icon">🥂</p>
            <figcaption className="gallery-info">
              <p className="gallery-event">Podium</p>
              <p className="gallery-caption">Podium Celebrations</p>
            </figcaption>
          </figure>

        </div>

      </div>
    </section>
  );
}

export default Gallery;