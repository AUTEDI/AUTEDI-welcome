import { useEffect, useState } from "react";
import { Logo } from "../icons";

const LINKS = [
  { label: "서비스 소개", href: "#benefits" },
  { label: "주요 기능", href: "#features" },
  { label: "학생 기록", href: "#insights" },
  { label: "도입 안내", href: "#consult" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " nav--floating" : ""}`}>
      <div className="nav__bar">
        <a href="#top" className="nav__logo" aria-label="AUTEDI 홈">
          <Logo />
        </a>

        <nav className="nav__links" aria-label="주요 메뉴">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#consult" className="btn btn--primary btn--sm">
            무료 상담 신청
          </a>
        </div>
      </div>
    </header>
  );
}
