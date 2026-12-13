import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { sections } from "../../site/sections";
import "./Navbar.css";

// Navbar text that differs from the section's registry label.
const LABEL_OVERRIDES = { about: "About Us", faq: "FAQs" };

// "Coming soon" link, shown right after the Timeline link. Not a real section.
const RULEBOOK_ITEM = { id: "rulebook", label: "Rulebook", disabled: true };

/**
 * The links come from the section registry (src/site/sections.js), so the
 * navbar always lists the same sections, in the same order, as the page.
 * A section with `nav: false` has no link of its own: while it is on screen
 * the link of the section above it stays highlighted.
 */
const NAV_ITEMS = [
  { id: "home", label: "Home" },
  ...sections
    .filter((s) => s.id !== "home" && s.nav !== false)
    .flatMap((s) => {
      const item = { id: s.id, label: LABEL_OVERRIDES[s.id] ?? s.label };
      return s.id === "timeline" ? [item, RULEBOOK_ITEM] : [item];
    }),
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
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY <= 16) {
        setActiveId("home");
        return;
      }

      // At the very bottom the last section is the one being read, even if a
      // short final section never reaches the probe line.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const lastLink = [...NAV_ITEMS].reverse().find((i) => !i.disabled);

      // The current section is the last one whose top edge has passed the
      // probe line near the top of the screen. Pick by position on the page
      // rather than by list order, so the two can never disagree.
      const probeOffset = Math.min(130, window.innerHeight * 0.25);
      let currentId = "home";
      let bestTop = -Infinity;

      for (const item of NAV_ITEMS) {
        if (item.disabled || item.id === "home") continue;
        const el = document.getElementById(item.id);
        if (!el) continue;

        const top = el.getBoundingClientRect().top;
        if (top <= probeOffset && top > bestTop) {
          bestTop = top;
          currentId = item.id;
        }
      }

      setActiveId(atBottom && lastLink ? lastLink.id : currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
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
    setActiveId(item.id);

    if (item.id === "home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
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
