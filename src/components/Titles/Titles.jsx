import React from 'react';
import './Titles.css';

function Titles() {
  return (
    <section id="titles" className="titles-section">
      <div className="wrapper">

        <span className="section-tag">Achievements</span>
        <h2 className="section-title">
          Titles &amp; <span className="orange-text">Records</span>
        </h2>

        <div className="titles-list">

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2015</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">👶</p>
              <div>
                <h3 className="title-name">Youngest F1 Driver Ever</h3>
                <p className="title-desc">Debuted at just 17 years old — breaking a record that stood for decades.</p>
              </div>
            </article>
          </div>

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2016</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">🥇</p>
              <div>
                <h3 className="title-name">Youngest Grand Prix Winner</h3>
                <p className="title-desc">Won the Spanish Grand Prix on his Red Bull debut. Still the youngest GP winner ever.</p>
              </div>
            </article>
          </div>

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2021</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">🏆</p>
              <div>
                <h3 className="title-name">Formula 1 World Champion</h3>
                <p className="title-desc">First championship won in Abu Dhabi on the final lap of the final race.</p>
              </div>
            </article>
          </div>

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2022</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">🏆</p>
              <div>
                <h3 className="title-name">F1 World Champion — Second Time</h3>
                <p className="title-desc">Won 15 races in the season. Red Bull and Verstappen were unstoppable.</p>
              </div>
            </article>
          </div>

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2023</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">📈</p>
              <div>
                <h3 className="title-name">Record 19 Wins in One Season</h3>
                <p className="title-desc">Broke the all-time record by winning 19 out of 22 races in a single year.</p>
              </div>
            </article>
          </div>

          <div className="title-item">
            <div className="title-year-col">
              <p className="title-year">2024</p>
              <span className="title-dot"></span>
            </div>
            <article className="title-card">
              <p className="title-icon">👑</p>
              <div>
                <h3 className="title-name">Fourth World Championship</h3>
                <p className="title-desc">Only Schumacher and Hamilton have won this many titles.</p>
              </div>
            </article>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Titles;