import { scrollToSection } from "../utils/navigation";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>{[["About", "about"], ["Projects", "projects"], ["Contact", "contact"]].map(([label, sectionId], index) => <a key={sectionId} href="/" tabIndex={menuOpen ? 0 : -1} onClick={event => { scrollToSection(event, sectionId); setMenuOpen(false); }}><span>0{index + 1}</span>{label}<b>↗</b></a>)}</div>;
