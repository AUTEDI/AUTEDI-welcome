import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Logo } from "../icons";
import { TALLY_EMBED_URL, TALLY_URL, external } from "../config";

/*
 * Tally 폼을 페이지 안에 바로 띄움.
 * 높이는 Tally 공식 스크립트(dynamicHeight)가 폼 내용에 맞춰 iframe 에 넣어 줌 → 항목을 바꿔도 코드 수정 불필요.
 * Tally 폼 자체 로고는 위아래 여백이 커서 가리고 페이지 로고를 넣음.
 */
const TALLY_SCRIPT = "https://tally.so/widgets/embed.js";
const FORM_CROP = 229; // 가리는 윗부분: Tally 로고 150 + 여백 50 + 첫 항목 위 여백 29. Tally 에서 로고를 지우면 29
const DONE_CROP = 200; // 제출 완료 화면에서 가리는 윗부분: 로고 150 + 여백 50 (안내 문구가 바로 이어짐)
const FORM_BOTTOM = 12; // 제출 버튼 아래 남는 여백
const TWO_COL_MIN = 577; // Tally 는 폭이 이보다 좁으면 2열을 1열로 바꿈
const MIN_SCALE = 0.75; // 좌우 배치에서 폼을 줄이는 한계. 더 필요하면 카드가 길어짐
const LOGO_H = 62; // 로고 + 폼과의 간격 (landing.css 와 같은 값)

function loadTally(iframe) {
  const start = () => {
    if (window.Tally) window.Tally.loadEmbeds();
    else if (!iframe.src) iframe.src = iframe.dataset.tallySrc; // 스크립트가 막힌 환경
  };
  if (window.Tally) {
    start();
    return;
  }
  let script = document.querySelector(`script[src="${TALLY_SCRIPT}"]`);
  if (!script) {
    script = document.createElement("script");
    script.src = TALLY_SCRIPT;
    document.body.appendChild(script);
  }
  script.addEventListener("load", start);
  script.addEventListener("error", start);
}

// 폼 iframe 이 보낸 '제출 완료' 메시지인지
const isSubmitted = (e, iframe) =>
  e.origin === "https://tally.so" &&
  e.source === iframe.contentWindow &&
  typeof e.data === "string" &&
  e.data.includes("Tally.FormSubmitted");

function TallyEmbed({ submitted, onSubmitted }) {
  const boxRef = useRef(null);
  const iframeRef = useRef(null);
  const [form, setForm] = useState({ height: 740, scale: 1 });

  const crop = submitted ? DONE_CROP : FORM_CROP;

  useEffect(() => {
    const box = boxRef.current;
    const iframe = iframeRef.current;
    const sideBySide = window.matchMedia("(min-width: 1200px)");

    const fit = () => {
      const height = Math.max(120, iframe.offsetHeight - crop - FORM_BOTTOM);
      const width = box.clientWidth;
      // 2열이 들어갈 만한 폭이면 살짝 줄여서 2열을 유지, 휴대폰은 원래 크기의 1열
      let scale = width >= 464 ? Math.min(1, width / TWO_COL_MIN) : 1;
      if (sideBySide.matches) {
        scale = Math.max(MIN_SCALE, Math.min(scale, (box.clientHeight - LOGO_H) / height));
      }
      scale = Math.floor(scale * 1000) / 1000;
      setForm((prev) => (prev.height === height && prev.scale === scale ? prev : { height, scale }));
    };

    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(iframe);
    return () => observer.disconnect();
  }, [crop]);

  useEffect(() => {
    const iframe = iframeRef.current;
    const onMessage = (e) => isSubmitted(e, iframe) && onSubmitted();
    window.addEventListener("message", onMessage);
    loadTally(iframe);
    return () => window.removeEventListener("message", onMessage);
  }, [onSubmitted]);

  // 제출하면 카드가 짧아져 안내 문구가 화면 위로 벗어날 수 있음 → 보이게 스크롤
  useEffect(() => {
    if (!submitted) return undefined;
    const timer = setTimeout(() => {
      if (boxRef.current.getBoundingClientRect().top < 80) {
        boxRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [submitted]);

  return (
    <div
      ref={boxRef}
      className="consult__tally"
      style={{
        "--form-h": `${form.height}px`,
        "--form-scale": form.scale,
        "--form-min-scale": MIN_SCALE,
        "--form-crop": `${crop}px`,
      }}
    >
      <div className="consult__logo">
        <Logo />
      </div>
      <div className="consult__form">
        <iframe ref={iframeRef} data-tally-src={TALLY_EMBED_URL} title="AUTEDI 무료 상담 신청" frameBorder="0" />
      </div>
    </div>
  );
}

const CHECKS = [
  "학원 규모와 수업 방식에 맞는 이용 방법 안내",
  "AI 첨삭 · 학생 기록 화면 직접 시연",
  "계정 발급부터 선생님 초대까지 도입 절차 안내",
];

const STEPS = [
  { no: "01", title: "도입 상담", desc: "학원 규모와 수업 방식에 맞는 이용 방법 안내" },
  { no: "02", title: "계정 발급", desc: "결제 후 운영팀이 원장님 계정 발급" },
  { no: "03", title: "선생님 초대", desc: "이메일 초대로 선생님이 바로 합류" },
  { no: "04", title: "첫 첨삭", desc: "학생 등록 후 학습지 사진 업로드" },
];

/*
 * 문의는 Tally 폼으로 받음.
 * embed=true  : 폼을 섹션 안에 iframe 으로 바로 보여줌 (기본)
 * embed=false : 폼 열기 버튼만 보여줌 (iframe 을 못 쓰는 환경용)
 */
export default function Consult({ embed = true }) {
  const [submitted, setSubmitted] = useState(false);
  const onSubmitted = useCallback(() => setSubmitted(true), []);

  return (
    <section id="consult" className="section section--panel consult">
      <div className="container consult__grid">
        <div className="consult__info" data-reveal>
          <h2 className="type-h1">
            우리 학원에 맞는 사용 방법이 궁금하신가요?
            <br />
            직접 설명해드립니다.
          </h2>
          <ul className="consult__checks">
            {CHECKS.map((c) => (
              <li key={c}>
                <Check size={16} />
                {c}
              </li>
            ))}
          </ul>

          <ol className="consult__steps">
            {STEPS.map((s) => (
              <li key={s.no} className={s.no === "04" ? "is-last" : ""}>
                <em>{s.no}</em>
                <b>{s.title}</b>
                <span>{s.desc}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="consult__card" data-reveal style={{ transitionDelay: "80ms" }}>
          {embed ? (
            <>
              <TallyEmbed submitted={submitted} onSubmitted={onSubmitted} />
              {!submitted && (
                <a href={TALLY_URL} className="consult__open" {...external}>
                  폼이 안 보이면 새 창에서 열기 <ArrowUpRight size={14} />
                </a>
              )}
            </>
          ) : (
            <div className="consult__cta-card">
              <h3 className="type-h2">무료 상담 신청</h3>
              <p>폼을 남겨주시면 도입 상담 일정을 안내드릴게요.</p>
              <ul>
                <li>
                  <Check size={14} /> AI 첨삭 · 학생 기록 화면 시연
                </li>
              </ul>
              <a href={TALLY_URL} className="btn btn--primary btn--block" {...external}>
                상담 신청 폼 열기 <ArrowUpRight size={14} />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
