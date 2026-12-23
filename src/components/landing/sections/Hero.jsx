import { useCallback, useEffect, useRef, useState } from "react";
import essayUrl from "../assets/sample-essay.jpg";
import {
  ChevronSide,
  Cursor,
  FigmaIcon,
  InfoIcon,
  LogoMark,
  MonitorIcon,
  QrIcon,
  SearchIcon,
  XIcon,
} from "../icons";
import { EASE_SOFT, click, hide, moveCursor, pop, press, resetUnderline, rise, setCursor, soft, typeText, underline, useSequence } from "../motion";

/*
 * 히어로 앱 화면 = Figma 'UI > 첨삭' 플로우를 그대로 옮긴 것 (1440 x 900 기준)
 * 업로드 → 파일 확인 → AI 첨삭 생성 중 → 첨삭 검토 → 완료 모달 을 반복 재생
 */

/* ---------- 데이터 ---------- */
const AREAS = [
  { name: "문법 및 철자", level: "Standard" },
  { name: "어휘 및 표현", level: "Advanced" },
  { name: "문장 구성", level: "Standard" },
  { name: "내용 및 요약", level: "Advanced" },
];

const STEPS = ["파일 업로드", "파일 확인", "AI 첨삭 생성", "첨삭 검토"];

// 사진 위 표시 위치 (%) — sample-essay.jpg 기준
const MARKS = [
  { kind: "fix", label: "gathered", box: { left: 79.9, top: 6.8, width: 9.0, height: 2.2 } },
  { kind: "fix", label: "adventure", box: { left: 62.5, top: 13.1, width: 13.2, height: 2.4 } },
  { kind: "fix", label: "flew", box: { left: 38.5, top: 22.8, width: 7.3, height: 2.7 } },
  { kind: "suggest", label: "attacked them", box: { left: 68.8, top: 26.4, width: 20.5, height: 2.4 } },
  { kind: "suggest", label: "Add how the trick fooled the cats.", box: { left: 6.9, top: 54.4, width: 88.9, height: 2.7 } },
];

const CARDS = [
  { icon: "catGrammar", tone: "red", text: "Many angry mice gathered outside", area: "문법 및 철자" },
  { icon: "catGrammar", tone: "red", text: "go on a secret adventure to escape", area: "문법 및 철자" },
  { icon: "catGrammar", tone: "red", text: "and little Benjamin flew together", area: "문법 및 철자" },
  { icon: "catVocab", tone: "brand", text: "pirate cats attacked them in the sky.", area: "어휘 및 표현" },
  { icon: "catContent", tone: "brand", text: "Add how the trick fooled the cats.", area: "내용 및 요약" },
];

const PROGRESS = ["이미지 인식", "AI 첨삭 생성", "첨삭 생성 완료"];


/* ---------- 디자인 크기 그대로 그리고 화면 폭에 맞춰 축소 ---------- */
const FRAME_W = 1440;
const FRAME_H = 900; // Figma 원본 화면 비율 1440 x 900
// 휴대폰: 그대로 줄이면 글자를 읽을 수 없어 세로로 재배치한 화면을 사용 (landing.css 의 .is-compact)
const COMPACT_MAX = 560;
const COMPACT_W = 480;
const COMPACT_H = 740;

function ScaledFrame({ children }) {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(() => Math.min(1120, window.innerWidth - 40));
  const compact = width <= COMPACT_MAX;
  const frameW = compact ? COMPACT_W : FRAME_W;
  const frameH = compact ? COMPACT_H : FRAME_H;
  const scale = compact ? width / frameW : Math.min(1, width / frameW);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const update = () => setWidth(wrap.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="scaled-frame" style={{ height: frameH * scale }}>
      <div
        className={`scaled-frame__inner${compact ? " is-compact" : ""}`}
        style={{ width: frameW, height: frameH, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- 앱 공통 조각 ---------- */
function Sidebar() {
  return (
    <aside className="app-side">
      <div className="app-side__logo">
        <LogoMark size={28} />
        <span>AUTEDI</span>
      </div>
      <nav className="app-side__menu">
        <FigmaIcon name="menu" />
        <span className="app-side__item">
          <FigmaIcon name="home" />홈
        </span>
        <span className="app-side__item is-active">
          <FigmaIcon name="correctionMenu" />
          AI 첨삭
        </span>
        <span className="app-side__item">
          <FigmaIcon name="student" />
          학생 관리
        </span>
        <span className="app-side__item">
          <FigmaIcon name="teacher" />
          선생님 관리
        </span>
      </nav>
    </aside>
  );
}

function Gnb() {
  return (
    <div className="app-gnb">
      <i className="app-gnb__avatar" />
      <span>학원명</span>
      <em>|</em>
      <span>김지은 선생님</span>
    </div>
  );
}

function Stepper() {
  return (
    <div className="stepper">
      <div className="stepper__dots">
        {STEPS.map((s, i) => (
          <span key={s} className="stepper__node" data-step>
            <b>{i + 1}</b>
          </span>
        ))}
      </div>
      <div className="stepper__labels">
        {STEPS.map((s) => (
          <span key={s} data-step-label>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function Segmented({ level }) {
  return (
    <span className="seg2">
      <span className={level === "Standard" ? "is-on" : ""}>Standard</span>
      <span className={level === "Advanced" ? "is-on" : ""}>Advanced</span>
    </span>
  );
}

function SettingsPanel({ withActions }) {
  return (
    <section className="app-settings">
      <h4>파일 설정</h4>
      <label className="app-field">
        <span>
          파일 제목 <i>*</i>
        </span>
        <span className="app-input">
          <span data-typed="Book Summary" data-field="title">
            Book Summary
          </span>
        </span>
      </label>
      <label className="app-field">
        <span>
          학생 선택 <i>*</i>
        </span>
        <span className="app-input">
          <span data-typed="김민지" data-field="student">
            김민지
          </span>
          <SearchIcon />
        </span>
      </label>

      <h4 className="app-settings__h4">AI 첨삭 설정</h4>
      <div className="app-info">
        <InfoIcon />
        <div>
          <b>학생 수준에 맞는 첨삭 강도를 설정해주세요.</b>
          <span>설정한 강도에 따라 AI의 첨삭 범위와 깊이가 달라져요.</span>
        </div>
        <XIcon />
      </div>
      {AREAS.map((a) => (
        <div key={a.name} className="app-area">
          <span>{a.name}</span>
          <Segmented level={a.level} />
        </div>
      ))}

      {withActions && (
        <div className="app-actions">
          <span className="app-btn">취소</span>
          <span className="app-btn app-btn--primary" data-confirm>
            확인
          </span>
        </div>
      )}
    </section>
  );
}

/* ---------- 단계별 화면 ---------- */
function UploadPhase() {
  return (
    <div className="phase phase--upload">
      <section className="app-panel app-upload">
        <h5>학생의 글을 업로드해주세요</h5>
        <p>파일을 가져올 기기를 선택해주세요.</p>
        <div className="app-upload__opt" data-pc>
          <b>
            <MonitorIcon /> PC에서 가져오기
          </b>
          <span>사진 또는 파일을 선택하거나 끌어다 놓으세요.</span>
        </div>
        <div className="app-upload__opt">
          <b>
            <QrIcon /> 모바일에서 가져오기
          </b>
          <span>QR 코드를 스캔해 사진 또는 파일을 업로드해주세요.</span>
        </div>

        {/* PC에서 가져오기 클릭 후: 파일이 하나씩 올라가는 상태 */}
        <div className="app-upload__progress" data-uploading>
          {["학습지_1.jpg", "학습지_2.jpg"].map((name, i) => (
            <div key={name} className="app-file" data-file>
              <span className="app-file__thumb" style={{ backgroundImage: `url(${essayUrl})` }} />
              <span className="app-file__info">
                <span className="app-file__name">
                  <b>{name}</b>
                  <em data-file-status>업로드 중</em>
                </span>
                <span className="app-file__track">
                  <span className="app-file__bar" data-file-bar />
                </span>
              </span>
              <span className="app-file__num">{i + 1}/2</span>
            </div>
          ))}
        </div>
      </section>
      <SettingsPanel />
    </div>
  );
}

function ConfirmPhase() {
  return (
    <div className="phase phase--confirm">
      <section className="app-panel app-confirm">
        <div className="app-confirm__thumbs">
          <span className="app-confirm__count">1/2</span>
          <span className="app-thumb is-active" style={{ backgroundImage: `url(${essayUrl})` }} data-thumb>
            <em>1</em>
            <XIcon size={10} />
          </span>
          <span className="app-thumb" style={{ backgroundImage: `url(${essayUrl})` }} data-thumb>
            <em>2</em>
            <XIcon size={10} />
          </span>
          <span className="app-mini-btn app-mini-btn--push">파일 추가</span>
          <span className="app-mini-btn">전체 삭제</span>
        </div>
        <div className="app-confirm__viewer">
          <span className="app-arrow">
            <ChevronSide dir="left" />
          </span>
          <img className="app-confirm__photo" src={essayUrl} alt="" data-photo />
          <span className="app-arrow">
            <ChevronSide dir="right" />
          </span>
          <div className="app-confirm__tools">
            <span className="app-zoom">− &nbsp;80% &nbsp;+</span>
            <span className="app-zoom">↻ &nbsp;▯</span>
          </div>
        </div>
      </section>
      <SettingsPanel withActions />
    </div>
  );
}

function GeneratingPhase() {
  return (
    <div className="phase phase--generating">
      <section className="app-panel app-generating">
        <FigmaIcon name="loadingLogo" size={124} className="app-generating__logo" />
        <b>AI 첨삭을 생성하고 있어요...</b>
        <div className="app-progress">
          {PROGRESS.map((p) => (
            <div key={p} className="app-progress__item">
              <span className="app-progress__track">
                <span className="app-progress__bar" data-progress />
              </span>
              <span className="app-progress__label" data-progress-label>
                {p} ✓
              </span>
            </div>
          ))}
        </div>
        <span className="app-btn app-btn--sm">취소</span>
      </section>
    </div>
  );
}

function ReviewPhase() {
  return (
    <div className="phase phase--review">
      <section className="app-panel app-review">
        <div className="app-review__bar">
          <div className="app-review__meta">
            <span>
              제목 <b>Book Summary</b>
            </span>
            <span>
              학생 <b>김민지</b>
            </span>
          </div>
          <div className="app-review__tools">
            <span className="app-zoom">− &nbsp;80% &nbsp;+</span>
            <span className="app-zoom">
              <u>U</u> &nbsp;| &nbsp;→ &nbsp;| &nbsp;⌄
            </span>
          </div>
        </div>
        <div className="app-review__body">
          <div className="app-review__pages">
            <span className="app-thumb app-thumb--lg is-active" style={{ backgroundImage: `url(${essayUrl})` }}>
              <em>1</em>
            </span>
            <span className="app-thumb app-thumb--lg" style={{ backgroundImage: `url(${essayUrl})` }}>
              <em>2</em>
            </span>
            <span className="app-review__count">1/2</span>
          </div>
          <div className="app-review__sheet">
            <div className="essay">
              <img src={essayUrl} alt="학생이 손으로 쓴 영어 글 학습지" />
              {MARKS.map((m) => (
                <span
                  key={m.label}
                  className={`essay__mark essay__mark--${m.kind}`}
                  style={{
                    left: `${m.box.left}%`,
                    top: `${m.box.top}%`,
                    width: `${m.box.width}%`,
                    height: `${m.box.height}%`,
                  }}
                  data-mark
                >
                  <i className="essay__line" data-line />
                  <em data-label>{m.label}</em>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="app-result">
        <div className="app-tabs">
          <span className="is-active">AI 첨삭</span>
          <span>수기 첨삭</span>
        </div>
        <div className="app-result__head">
          <h4>
            AI 첨삭 <span data-result-count>5개</span>
          </h4>
          <span className="app-legend app-legend--red">
            <FigmaIcon name="legendCorrection" /> 오류 수정
          </span>
          <span className="app-legend app-legend--brand">
            <FigmaIcon name="legendSuggestion" /> 개선 제안
          </span>
        </div>
        <ul className="app-cards">
          {CARDS.map((c) => (
            <li key={c.text} className="ccard" data-card>
              <span className={`ccard__icon ccard__icon--${c.tone}`}>
                <FigmaIcon name={c.icon} />
              </span>
              <span className="ccard__text">
                <b>
                  <FigmaIcon name="arrowRight" /> {c.text}
                </b>
                <em>{c.area}</em>
              </span>
              <FigmaIcon name="more" className="ccard__more" />
            </li>
          ))}
        </ul>
        <div className="app-actions">
          <span className="app-btn">임시 저장</span>
          <span className="app-btn app-btn--primary" data-complete>
            첨삭 완료
          </span>
        </div>
      </section>
    </div>
  );
}

function CompleteModal() {
  return (
    <div className="app-dim" data-modal>
      <div className="app-modal" data-modal-box>
        <span className="app-modal__close">
          <FigmaIcon name="close" />
        </span>
        <span className="app-modal__icon">
          <FigmaIcon name="editCompleted" />
        </span>
        <h4>
          김민지 학생의 ‘Book Summary’
          <br />
          첨삭이 완성됐어요!
        </h4>
        <u>PDF 저장하기</u>
        <div className="app-modal__actions">
          <span className="app-btn">새 첨삭 시작</span>
          <span className="app-btn app-btn--primary">홈으로 돌아가기</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 히어로 앱 화면 + 시퀀스 ---------- */
const DESC = {
  upload: "학생의 글이 담긴 이미지나 스캔 파일을 업로드해주세요.",
  confirm: "학생의 글이 담긴 이미지나 스캔 파일을 업로드해주세요.",
  generating: "업로드한 학습지를 분석하고 사진 위에 첨삭을 표시하는 중이에요",
  review: "원본 사진 위 표시를 선택하면 오른쪽에서 수정하거나 삭제할 수 있어요.",
};

function HeroApp() {
  const rootRef = useRef(null);

  const run = useCallback((q, root) => {
    const $ = (s) => root.querySelector(s);
    const $$ = (s) => [...root.querySelectorAll(s)];
    const frame = $("[data-frame]");
    const cursorPos = $("[data-cursor-pos]");
    const cursor = $("[data-cursor]");
    const desc = $("[data-desc]");
    const steps = $$("[data-step]");
    const stepLabels = $$("[data-step-label]");

    const setPhase = (phase, step) => {
      root.dataset.phase = phase;
      desc.textContent = DESC[phase] || DESC.review;
      steps.forEach((el, i) => el.classList.toggle("is-active", i === step));
      stepLabels.forEach((el, i) => el.classList.toggle("is-active", i === step));
    };

    // 단계가 바뀔 때 새 화면이 살짝 떠오르며 서서히 나타남
    const fadeIn = (sel) => {
      const el = $(sel);
      if (!el) return;
      el.getAnimations().forEach((x) => x.cancel());
      el.animate(
        [
          { opacity: 0, transform: "translateY(10px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 550, easing: EASE_SOFT, fill: "forwards" }
      );
    };

    // 0. 업로드
    setPhase("upload", 0);
    fadeIn(".phase--upload");
    hide($("[data-modal]"));
    setCursor(cursorPos, 1180, 760);
    const typed = $$(".phase--upload [data-typed]");
    typed.forEach((el) => {
      el.textContent = "";
    });
    const files = $$("[data-file]");
    const fileBars = $$("[data-file-bar]");
    const fileStatus = $$("[data-file-status]");
    files.forEach(hide);
    fileBars.forEach((el) => {
      el.getAnimations().forEach((x) => x.cancel());
      el.style.transform = "scaleX(0)";
    });
    fileStatus.forEach((el) => {
      el.textContent = "업로드 중";
      el.classList.remove("is-done");
    });
    q.at(300, () => typeText(q, typed[0], 500));
    q.at(900, () => typeText(q, typed[1], 300));
    q.at(1400, () => moveCursor(cursorPos, $(".phase--upload [data-pc]"), frame, 800));
    q.at(2300, () => {
      click(cursor, 450);
      press($(".phase--upload [data-pc]"), 450);
    });

    // 0-1. 업로드 중 — 선택 카드가 사라지고 파일이 한 줄씩 올라가며 진행바가 참
    q.at(2600, () => {
      root.dataset.phase = "uploading";
      files.forEach((el, i) =>
        q.at(i * 280, () => {
          soft(el, 0.98, 600, 10);
          q.at(200, () =>
            fileBars[i].animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
              duration: 1100,
              easing: "cubic-bezier(0.45, 0.05, 0.25, 1)",
              fill: "forwards",
            })
          );
          q.at(1300, () => {
            fileStatus[i].textContent = "완료";
            fileStatus[i].classList.add("is-done");
          });
        })
      );
    });

    // 1. 파일 확인 — 화면이 서서히 바뀌고, 썸네일 → 사진 순서로 떠오름
    q.at(4500, () => {
      setPhase("confirm", 1);
      fadeIn(".phase--confirm");
      const thumbs = $$("[data-thumb]");
      const photo = $(".phase--confirm [data-photo]");
      thumbs.forEach(hide);
      hide(photo);
      thumbs.forEach((el, i) => q.at(150 + i * 180, () => soft(el, 0.96, 600, 8)));
      q.at(350, () => soft(photo, 0.98, 800, 12));
    });
    q.at(5900, () => moveCursor(cursorPos, $(".phase--confirm [data-confirm]"), frame, 800));
    q.at(6800, () => {
      click(cursor, 450);
      press($(".phase--confirm [data-confirm]"), 450);
    });

    // 2. 생성 중
    q.at(7100, () => {
      setPhase("generating", 2);
      fadeIn(".phase--generating");
      const bars = $$("[data-progress]");
      const labels = $$("[data-progress-label]");
      bars.forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.style.transform = "scaleX(0)";
      });
      labels.forEach((el) => el.classList.remove("is-done"));
      bars.forEach((el, i) =>
        q.at(200 + i * 750, () => {
          el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
            duration: 700,
            easing: "cubic-bezier(0.3, 0.7, 0.2, 1)",
            fill: "forwards",
          });
          q.at(700, () => labels[i].classList.add("is-done"));
        })
      );
    });

    // 3. 첨삭 검토 — 사진 위 표시와 카드가 하나씩
    q.at(9800, () => {
      setPhase("review", 3);
      fadeIn(".phase--review");
      const marks = $$("[data-mark]");
      const cards = $$("[data-card]");
      marks.forEach(resetUnderline);
      cards.forEach(hide);
      marks.forEach((el, i) =>
        q.at(200 + i * 420, () => {
          underline(q, el);
          q.at(180, () => rise(cards[i], 0, 10));
        })
      );
    });
    q.at(12200, () => moveCursor(cursorPos, $("[data-complete]"), frame, 800));
    q.at(13100, () => {
      click(cursor, 450);
      press($("[data-complete]"), 450);
    });

    // 4. 완료 모달
    q.at(13400, () => {
      const modal = $("[data-modal]");
      modal.getAnimations().forEach((a) => a.cancel());
      modal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, fill: "forwards" });
      soft($("[data-modal-box]"), 0.96, 600, 12);
    });
    q.loop(16600);
  }, []);

  useSequence(rootRef, run);

  return (
    <div ref={rootRef} className="happ" data-phase="review">
      <div className="happ__window">

        <div className="app" data-frame>
          <Sidebar />
          <div className="app-main">
            <Gnb />
            <div className="app-content">
              <div className="app-content__inner">
                <div className="app-title">
                  <div>
                    <h3>AI 첨삭</h3>
                    <p data-desc>{DESC.review}</p>
                  </div>
                  <Stepper />
                </div>
                <div className="app-stage">
                  <UploadPhase />
                  <ConfirmPhase />
                  <GeneratingPhase />
                  <ReviewPhase />
                </div>
              </div>
              <div className="app-content__spacer" />
            </div>
          </div>
          <CompleteModal />
          <div className="happ__cursor" data-cursor-pos aria-hidden="true">
            <span data-cursor>
              <Cursor />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__copy">
        <h1 className="type-hero">
          <span className="hero__line animate-appear">첨삭은 빠르게,</span>
          <span className="hero__line animate-appear">
            <span>
              피드백은 <span className="text-brand">쌓이게.</span>
            </span>
            <span className="hero-sheen" aria-hidden="true">
              피드백은 쌓이게.
            </span>
          </span>
        </h1>
        <p className="hero__sub type-h3 animate-appear">
          영어 글쓰기 교육기관을 위한 올인원 AI 첨삭 업무관리 서비스
        </p>
      </div>

      <div className="hero__visual">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__frame animate-appear-late">
          <ScaledFrame>
            <HeroApp />
          </ScaledFrame>
        </div>
      </div>

    </section>
  );
}
