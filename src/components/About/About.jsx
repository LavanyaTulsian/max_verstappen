import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="wrapper">

        <span className="section-tag">Biography</span>
        <h2 className="section-title">
          Born to <span className="orange-text">Race</span>
        </h2>

        <div className="about-layout">

          {/* image on the left */}
          <div className="about-image-box">
            <img
              src="https://picsum.photos/seed/verstappen/400/400"
              alt="Max Verstappen portrait"
              width="400"
              height="400"
            />
            <div className="about-image-caption">
              <h3>MAX VERSTAPPEN</h3>
              <p>b. September 30, 1997 · Hasselt, Belgium</p>
            </div>
          </div>

          {/* text on the right */}
          <div className="about-text">

            <p className="about-para">
              Born on September 30, 1997, in Hasselt, Belgium.
              His father <strong>Jos Verstappen</strong> was an F1 driver,
              and Max grew up karting from the age of four.
              Racing was never a hobby — it was always the plan.
            </p>

            <p className="about-para">
              He became the <strong>youngest ever F1 driver</strong> when
              he debuted at Toro Rosso in 2015, aged just 17. He then won
              the <strong>Spanish Grand Prix</strong> on his Red Bull debut
              in 2016 — still the youngest GP winner in history.
            </p>

            <p className="about-para">
              Since then he has won <strong>four World Championships</strong>
              in a row — in 2021, 2022, 2023, and 2024. He is widely
              considered the most dominant driver of his generation.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
