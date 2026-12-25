// 외부 링크·사업자 정보 한 곳에서 관리

/* ---------- 문의 (Tally) ---------- */
export const TALLY_FORM_ID = "4ax9do";
export const TALLY_URL = `https://tally.so/r/${TALLY_FORM_ID}`;
export const TALLY_EMBED_URL = `https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

// 새 창으로 여는 외부 링크 공통 속성
export const external = { target: "_blank", rel: "noopener noreferrer" };

/* ---------- 푸터 사업자 정보 ---------- */
export const BUSINESS = {
  companyName: "AUTEDI",
  ceo: "정승우",
  address: "경기도 용인시 기흥구 마북로 139, 108동 1001호(마북동, 교동마을현대필그린아파트)",
  phone: "010-3839-2954",
  email: "contact@autedi.co.kr",
  bizNo: "362-25-02103", // 사업자등록번호
  hosting: "가비아",
};

// 개인정보처리방침 화면 주소 (App.jsx 가 이 해시를 보고 화면을 바꿈)
export const PRIVACY_HASH = "#privacy";

// 마케팅 정보 활용 동의 화면 주소 (Tally 폼의 "마케팅정보확인 동의" 링크가 여는 곳)
export const MARKETING_HASH = "#marketing";
