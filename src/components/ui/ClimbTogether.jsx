import { Link } from "react-router-dom";
import "./ClimbTogether.css";

const YOU = "M-50 560 C200 540 260 400 480 440 S760 470 900 260 S1100 90 1150 80";
const US = "M-50 480 C150 420 300 580 500 500 S720 300 880 340 S1080 140 1150 80";

export default function ClimbTogether() {
  return (
    <section className="climb">
      <svg className="climb-bg" viewBox="0 0 1200 600"
           preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path id="path-you" className="climb-line you" d={YOU} />
        <path id="path-us" className="climb-line us" d={US} />

        <circle className="climb-dot you" r="9">
          <animateMotion dur="7s" repeatCount="indefinite">
            <mpath href="#path-you" />
          </animateMotion>
        </circle>
        <circle className="climb-dot us" r="9">
          <animateMotion dur="7s" repeatCount="indefinite">
            <mpath href="#path-us" />
          </animateMotion>
        </circle>

        <circle className="climb-goal" cx="1150" cy="80" r="14" />
      </svg>

      <div className="climb-content">
        <h2>You climb. We climb with you.</h2>
        <p>
          Bring the curiosity and commitment. We bring the mentorship,
          partner internships, and career pathways.
        </p>
        <div className="climb-actions">
          <Link to="/contact" className="climb-btn solid">Start your learning journey</Link>
          <Link to="/careers" className="climb-btn ghost">Explore career pathways</Link>
        </div>
      </div>
    </section>
  );
}