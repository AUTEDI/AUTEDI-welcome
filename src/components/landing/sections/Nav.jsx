import { useEffect, useState } from "react";
import { Logo, MenuIcon } from "../icons";

const LINKS = [
  { label: "서비스 소개", href: "#benefits" },
  { label: "주요 기능", href: "#features" },
  { label: "학생 기록", href: "#insights" },
  { label: "도입 안내", href: "#consult" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // 휴대폰 메뉴

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 휴대폰 메뉴: Esc 또는 바깥을 누르면 닫힘
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => !e.target.closest(".nav") && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className={`nav${scrolled || open ? " nav--floating" : ""}`}>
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
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen(!open)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="nav-menu" className="nav__menu" aria-label="주요 메뉴">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
