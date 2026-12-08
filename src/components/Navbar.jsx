import { useEffect } from "preact/hooks";
import { scrollToSection } from "../utils/navigation";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="/" onClick={event => scrollToSection(event, "home")} className="brand">
          <span className="brand-initials">AN</span>
          <span className="brand-name"><strong>Abdullah Nadeem</strong><small>SOFTWARE ENGINEER</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          <span>{menuOpen ? "CLOSE" : "MENU"}</span><b aria-hidden="true">{menuOpen ? "×" : "☰"}</b>
        </button>
        <div className="nav-links">
          <a href="/" onClick={event => scrollToSection(event, "about")}>About</a>
          <a href="/" onClick={event => scrollToSection(event, "projects")}>Projects</a>
          <a href="/" onClick={event => scrollToSection(event, "contact")} className="nav-contact">Contact</a>
        </div>
      </div>
    </nav>
  );
};
