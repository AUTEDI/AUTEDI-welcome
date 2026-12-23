// 로고·아이콘 (전부 인라인 SVG)

import * as FIGMA from "./figmaIcons";

// Figma 에서 내보낸 SVG 그대로 렌더 (figmaIcons.js)
export function FigmaIcon({ name, size, className = "" }) {
  return (
    <span
      className={`ficon ${className}`}
      style={size ? { width: size, height: size } : undefined}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: FIGMA[name] }}
    />
  );
}

// AUTEDI 심볼 로고 (Figma symbol logo-AUTEDI). light=true 면 흰색으로 (어두운 배경용)
export function LogoMark({ size = 28, light = false }) {
  return <FigmaIcon name="logo" size={size} className={light ? "ficon--white" : ""} />;
}

export function Logo({ light = false, size = 28 }) {
  return (
    <span className={`logo${light ? " logo--light" : ""}`}>
      <LogoMark size={size} light={light} />
      <span className="logo__word">AUTEDI</span>
    </span>
  );
}

export function Cursor() {
  return (
    <svg className="cursor-svg" width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
      <path
        d="M3 2 L18 13 L11 14 L14.5 21.5 L11.5 22.8 L8 15.4 L3 20 Z"
        fill="#111"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 L11 5 M6 5 H11 V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chevron({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5 L6 7.5 L9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UploadIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 10.5 V3 M5 6 L8 3 L11 6 M3 11 V13 H13 V11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 1 L8.3 5.7 L13 7 L8.3 8.3 L7 13 L5.7 8.3 L1 7 L5.7 5.7 Z" fill="currentColor" />
    </svg>
  );
}

export function MailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 4.5 L8 8.5 L13.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function PhoneIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4.5 2.5 L6.5 2.5 L7.5 5.5 L6 6.5 C6.8 8.2 7.8 9.2 9.5 10 L10.5 8.5 L13.5 9.5 L13.5 11.5 C13.5 12.6 12.6 13.5 11.5 13.4 C6.6 13 3 9.4 2.6 4.5 C2.5 3.4 3.4 2.5 4.5 2.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 사이드바 메뉴용 작은 아이콘
export function MenuDot() {
  return <span className="menu-dot" aria-hidden="true" />;
}

export function MonitorIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
      <rect x="2" y="3" width="14" height="9.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6.5 15.5 H11.5 M9 12.5 V15.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function QrIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
      <path d="M2.5 6 V3.5 A1 1 0 0 1 3.5 2.5 H6 M12 2.5 H14.5 A1 1 0 0 1 15.5 3.5 V6 M15.5 12 V14.5 A1 1 0 0 1 14.5 15.5 H12 M6 15.5 H3.5 A1 1 0 0 1 2.5 14.5 V12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="5.5" y="5.5" width="3" height="3" rx="0.5" fill="currentColor" />
      <rect x="9.5" y="9.5" width="3" height="3" rx="0.5" fill="currentColor" />
      <rect x="9.5" y="5.5" width="3" height="3" rx="0.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="5.5" y="9.5" width="3" height="3" rx="0.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function InfoIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M7 6.3 V10 M7 4.2 V4.3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="6.2" cy="6.2" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M9.4 9.4 L12.2 12.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ open = false }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <path
        d={open ? "M5 5 L17 17 M17 5 L5 17" : "M3 6 H19 M3 11 H19 M3 16 H19"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function XIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 3 L9 9 M9 3 L3 9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronSide({ size = 14, dir = "left" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d={dir === "left" ? "M8.5 3.5 L5 7 L8.5 10.5" : "M5.5 3.5 L9 7 L5.5 10.5"} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DocIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 1.5 H9.5 L13 5 V13.5 A1 1 0 0 1 12 14.5 H4 A1 1 0 0 1 3 13.5 V2.5 A1 1 0 0 1 4 1.5 Z" fill="#a7aff0" />
      <path d="M9.5 1.5 V5 H13" fill="#cdd2f7" />
      <path d="M5.5 8.5 H10.5 M5.5 11 H9" stroke="#fbfbfb" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
