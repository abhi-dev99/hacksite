import { siteConfig } from "../../config/siteConfig";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">{siteConfig.eventName}</p>
        <p className="footer__org">Organised by {siteConfig.organisers.join(" × ")}</p>
        <p className="footer__note">End of transmission.</p>
      </div>
    </footer>
  );
}
