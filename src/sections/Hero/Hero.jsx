import { siteConfig } from "../../config/siteConfig";
import "./Hero.css";

/**
 * HERO section  →  appears at #home, preview at /?section=home
 * Owner: (add your name in README.md in this folder)
 *
 * Minimal starter so the site has a top. The hero team should replace it
 * with the real design. Keep class names prefixed "hero-".
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <p className="hero-kicker">
          {siteConfig.organisers.join(" × ")} <span>present</span>
        </p>
        <h1 className="hero-title" id="hero-title">
          {siteConfig.eventName}
        </h1>
        <p className="hero-sub">{siteConfig.tagline}</p>
        <p className="hero-placeholder">Starter hero · to be designed by the hero team</p>
      </div>
    </section>
  );
}
