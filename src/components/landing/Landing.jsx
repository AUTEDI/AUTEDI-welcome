import { useRef } from "react";
import "./landing.css";
import { useReveal } from "./motion";
import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import Benefits from "./sections/Benefits";
import Features from "./sections/Features";
import Insights from "./sections/Insights";
import Consult from "./sections/Consult";
import Footer from "./sections/Footer";

/*
 * AUTEDI 랜딩 페이지
 * 레이아웃·모션: snipit.im 구조 참고 / 내용: AUTEDI 서비스 소개서
 *
 * 문의: Tally 폼 (config.js 의 TALLY_URL)
 * consultEmbed: 상담 섹션에 Tally 폼을 iframe 으로 넣을지 (기본 true)
 */
export default function Landing({ consultEmbed = true }) {
  const rootRef = useRef(null);
  useReveal(rootRef);

  return (
    <div ref={rootRef} className="lp">
      <Nav />
      <main>
        <Hero />
        <Benefits />
        <Features />
        <Insights />
        <Consult embed={consultEmbed} />
      </main>
      <Footer />
    </div>
  );
}
