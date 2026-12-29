import { useEffect, useState } from "react";
import Landing from "./components/landing/Landing";
import Privacy from "./components/landing/Privacy";
import { MARKETING_HASH, PRIVACY_HASH } from "./components/landing/config";
import { MARKETING_SECTIONS } from "./components/landing/marketingContent";
import { useBrowserLayoutEffect } from "./components/landing/motion";
import { PRIVACY_SECTIONS } from "./components/landing/privacyContent";

/*
 * 화면이 몇 개뿐이라 라우터 없이 주소 해시로 전환
 * (#privacy → 개인정보처리방침, #marketing → 마케팅 정보 활용 동의. Tally 폼의 링크가 이 주소를 엶).
 * 서버 설정 없이 어느 호스팅에서나 새로고침·링크 공유가 됨.
 */
const PAGES = {
  [PRIVACY_HASH]: { title: "개인정보 처리방침", sections: PRIVACY_SECTIONS },
  [MARKETING_HASH]: { title: "마케팅 정보 활용 동의", sections: MARKETING_SECTIONS },
};
// 랜딩 제목은 index.html 의 <title> 한 곳에서 관리
const HOME_TITLE = typeof document === "undefined" ? "" : document.title;
const currentPage = () => PAGES[window.location.hash] || null;

export default function App(landingProps) {
  // 미리 만들어 둔 HTML(랜딩)과 첫 화면이 같아야 하므로, 주소 해시는 화면이 붙은 직후에 읽음
  const [page, setPage] = useState(null);
  const [ready, setReady] = useState(false);

  useBrowserLayoutEffect(() => {
    setPage(currentPage());
    setReady(true);
  }, []);

  useEffect(() => {
    const onHashChange = () => setPage(currentPage());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useBrowserLayoutEffect(() => {
    if (!ready) return;
    document.documentElement.classList.remove("is-doc");
    document.title = page ? `${page.title} | AUTEDI` : HOME_TITLE;
    const id = window.location.hash.slice(1);
    const target = !page && id && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, ready]);

  return page ? <Privacy {...page} /> : <Landing {...landingProps} />;
}
