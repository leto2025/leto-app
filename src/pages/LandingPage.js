import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="landing">
      <div className="landing-inner">

        <div className="landing-badge">LETO</div>

        <h1 className="landing-title">
          Luxury Entertainment.
          <br />
          Built For Students.
        </h1>

        <p className="landing-subtitle">
          LETO is creating concerts, festivals, and brand activations shaped
          by REAL student voices. Start by taking the entertainment survey —
          it helps guide the first wave of LETO events.
        </p>

        <div className="landing-buttons">
          <Link to="/survey">
            <button className="btn-primary">Take the Survey</button>
          </Link>

          <a className="btn-secondary" href="mailto:leto@sponsors.com">
            Sponsor Inquiry
          </a>
        </div>

        <div className="landing-strip">
          Music • Fashion • Tech • Beverage • Culture • Nightlife
        </div>
      </div>
    </div>
  );
}

export default LandingPage;