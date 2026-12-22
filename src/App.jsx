import { useEffect, useLayoutEffect, useState } from "react";
import Landing from "./components/landing/Landing";
import Privacy from "./components/landing/Privacy";
import { PRIVACY_HASH } from "./components/landing/config";

/*
 * 화면이 두 개뿐이라 라우터 없이 주소 해시로 전환 (#privacy → 개인정보처리방침).
 * 서버 설정 없이 어느 호스팅에서나 새로고침·링크 공유가 됨.
 */
const isPrivacy = () => window.location.hash === PRIVACY_HASH;

export default function App(landingProps) {
  const [privacy, setPrivacy] = useState(isPrivacy);

  useEffect(() => {
    const onHashChange = () => setPrivacy(isPrivacy());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useLayoutEffect(() => {
    document.title = privacy ? "개인정보 처리방침 | AUTEDI" : "AUTEDI — AI 첨삭 업무관리";
    const id = window.location.hash.slice(1);
    const target = !privacy && id && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [privacy]);

  return privacy ? <Privacy /> : <Landing {...landingProps} />;
}
