import { useReducedMotion } from "framer-motion";
import TheCrew from "./TheCrew.jsx";
import "../About/AboutPage.css";
import "./Team.css";

/**
 * THE CREW section  →  appears at #team, preview at /?section=team
 * From the "ABOUT US" build: the organising team from both communities, then
 * the "Every heist needs a crew" call to action. Member names, roles, photos
 * and links live in data/crew.js. Styles: ../About/AboutPage.css (.aboutpg).
 */
export default function Team() {
  const reducedMotion = Boolean(useReducedMotion());
  return (
    <div className="aboutpg">
      <TheCrew reducedMotion={reducedMotion} />

      <section className="heist-join" aria-labelledby="join-heading">
        <div className="heist-join__inner">
          <div>
            <span className="heist-kicker">READY TO INFILTRATE?</span>
            <h2 id="join-heading" className="heist-title">
              EVERY HEIST NEEDS A <span className="heist-title__red">CREW</span>
            </h2>
            <p className="heist-subtitle">
              Your next big idea starts with a team. Lock in your squad and enter the operation.
            </p>
          </div>
          <a href="#register" className="heist-join__cta">
            <span>ENTER THE HEIST</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </section>
    </div>
  );
}
