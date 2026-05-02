import React from 'react';
import './Career.css';

function SeasonCard(props) {
  return (
    <article className="season-card">
      <p className="season-year">{props.year}</p>
      <p className="season-team">{props.team}</p>
      <p className="season-result">{props.result}</p>
      <div className="season-stats">
        <p><span>Wins: </span>{props.wins}</p>
        <p><span>Poles: </span>{props.poles}</p>
        <p><span>Position: </span>{props.position}</p>
      </div>
    </article>
  );
}

function Career() {
  return (
    <section id="career" className="career-section">
      <div className="wrapper">

        <span className="section-tag">Racing Career</span>
        <h2 className="section-title">
          Season by <span className="orange-text">Season</span>
        </h2>

        <div className="career-grid">

          <SeasonCard
            year="2015"
            team="Toro Rosso"
            result="Youngest F1 debutant ever — aged 17"
            wins={0}
            poles={0}
            position="12th"
          />

          <SeasonCard
            year="2016"
            team="Red Bull Racing"
            result="Won Spanish GP on debut — youngest winner ever"
            wins={1}
            poles={0}
            position="5th"
          />

          <SeasonCard
            year="2021"
            team="Red Bull Racing"
            result="First World Championship — decided on final lap"
            wins={10}
            poles={10}
            position="1st"
          />

          <SeasonCard
            year="2022"
            team="Red Bull Racing"
            result="Second championship with 15 wins in one season"
            wins={15}
            poles={9}
            position="1st"
          />

          <SeasonCard
            year="2023"
            team="Red Bull Racing"
            result="Record 19 wins — most ever in a single F1 season"
            wins={19}
            poles={12}
            position="1st"
          />

          <SeasonCard
            year="2024"
            team="Red Bull Racing"
            result="Fourth consecutive World Championship"
            wins={8}
            poles={5}
            position="1st"
          />

        </div>

      </div>
    </section>
  );
}

export default Career;