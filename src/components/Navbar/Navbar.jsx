import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "timeline", label: "Timeline" },
  { id: "challenges", label: "Themes / Tracks" },
  { id: "rulebook", label: "Rulebook", disabled: true },
  { id: "faq", label: "FAQs" },
  { id: "about", label: "About Us" },
  { id: "sponsors", label: "Sponsors" },
];

/**
 * Site navbar: brand logo + vertical divider, section links with scroll-spy
 * active underline, disabled Rulebook placeholder, and Register CTA.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probeY = window.scrollY + 120;
      let current = "home";
      for (const item of NAV_ITEMS) {
        if (item.disabled) continue;
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleNavClick = (e, item) => {
    if (item.disabled) {
      e.preventDefault();
      return;
    }
    setOpen(false);
    const target = document.getElementById(item.id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__inner">
        <div className="nav__left">
          <a
            className="nav__brand"
            href="#home"
            onClick={(e) => handleNavClick(e, { id: "home" })}
          >
            {!logoError ? (
              <img
                src="/brand/logo.png"
                width={1024}
                height={341}
                alt="VIT × CCOEW"
                className="nav__logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="nav__logo-text">
                VIT <span className="nav__logo-x">×</span> CCOEW
              </span>
            )}
          </a>
          <span className="nav__divider" aria-hidden="true" />
        </div>

        <nav id="nav-links" className="nav__links" aria-label="Main">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.disabled ? "#rulebook" : `#${item.id}`}
                  aria-disabled={item.disabled ? "true" : undefined}
                  aria-current={activeId === item.id ? "page" : undefined}
                  className={`${activeId === item.id ? "is-active" : ""}${item.disabled ? " is-disabled" : ""}`}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="nav__cta nav__cta--mobile" href="#register" onClick={() => setOpen(false)}>
            <span>Register Now</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </nav>

        <div className="nav__right">
          <a className="nav__cta" href="#register">
            <span>Register Now</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
