// 외부 링크·사업자 정보 한 곳에서 관리

/* ---------- 문의 (Tally) ---------- */
export const TALLY_FORM_ID = "4ax9do";
export const TALLY_URL = `https://tally.so/r/${TALLY_FORM_ID}`;
export const TALLY_EMBED_URL = `https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1`;

// 새 창으로 여는 외부 링크 공통 속성
export const external = { target: "_blank", rel: "noopener noreferrer" };

/* ---------- 푸터 사업자 정보 ----------
 * TODO 로 표시된 값은 아직 받지 못한 정보 — 채우기 전엔 화면에 "[입력 필요]" 로 보임
 */
export const BUSINESS = {
  companyName: "AUTEDI", // 상호 — 사업자등록증상 상호와 같은지 확인 필요
  ceo: "", // TODO 대표자명
  address: "서울특별시 마포구 와우산로 94",
  phone: "010-3839-2954",
  email: "contact@autedi.co.kr",
  bizNo: "362-25-02103", // 사업자등록번호
  mailOrderNo: "", // TODO 통신판매업 신고번호 (신고 전이면 비워두고 확인)
  hosting: "", // TODO 호스팅 제공자 (예: 배포하는 곳)
};

// 공정거래위원회 사업자정보확인 페이지 (사업자등록번호 숫자만)
export const BIZ_INFO_URL = `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${BUSINESS.bizNo.replace(/-/g, "")}`;

export const LEGAL_LINKS = {
  terms: "/terms", // TODO 이용약관 페이지 경로
  privacy: "/privacy", // TODO 개인정보처리방침 페이지 경로
};
