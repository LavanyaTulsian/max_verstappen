import React from 'react';
import './Social.css';

function Social() {
  return (
    <section id="social" className="social-section">
      <div className="wrapper">

        <blockquote className="social-quote">
          <p>"I don't think about records. I just want to win every race I enter."</p>
          <cite>— Max Verstappen</cite>
        </blockquote>

        <span className="section-tag">Follow Max</span>
        <h2 className="section-title">
          Stay <span className="orange-text">Connected</span>
        </h2>

        <div className="social-grid">

          <a href="https://www.instagram.com/maxverstappen1"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card">
            <p className="social-icon">📸</p>
            <p className="social-platform">Instagram</p>
            <p className="social-handle">@maxverstappen1</p>
            <p className="social-count">18M+ Followers</p>
          </a>

          <a href="https://twitter.com/Max33Verstappen"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card">
            <p className="social-icon">🐦</p>
            <p className="social-platform">X / Twitter</p>
            <p className="social-handle">@Max33Verstappen</p>
            <p className="social-count">6M+ Followers</p>
          </a>

          <a href="https://www.youtube.com/channel/UC1Aha9aLmlkIbBN-iAttBzw"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card">
            <p className="social-icon">▶️</p>
            <p className="social-platform">YouTube</p>
            <p className="social-handle">Max Verstappen Official</p>
            <p className="social-count">2M+ Subscribers</p>
          </a>

          <a href="https://www.verstappen.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card">
            <p className="social-icon">🌐</p>
            <p className="social-platform">Official Website</p>
            <p className="social-handle">maxverstappen.com</p>
            <p className="social-count">News and Updates</p>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Social;