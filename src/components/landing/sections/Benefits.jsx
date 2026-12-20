import { useCallback, useRef } from "react";
import essayUrl from "../assets/sample-essay.jpg";
import { Cursor, LogoMark, UploadIcon } from "../icons";
import { EASE_SOFT, click, countUp, hide, press, soft, useSequence } from "../motion";

/* 1. 사진 한 장 → 3분 첨삭 : 학습지를 누르면 첨삭 결과가 양옆에서 튀어나옴 */
function UploadDiagram() {
  const ref = useRef(null);
  const run = useCallback((q, root) => {
    const picked = root.querySelector("[data-picked]");
    const cursor = root.querySelector("[data-cursor]");
    const sides = [...root.querySelectorAll("[data-side]")];
    picked.getAnimations().forEach((a) => a.cancel());
    sides.forEach(hide);

    q.at(700, () => {
      click(cursor, 500);
      picked.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.96)", offset: 0.35 }, { transform: "scale(1.03)" }],
        { duration: 700, easing: EASE_SOFT, fill: "forwards" }
      );
      sides.forEach((el, i) => q.at(400 + i * 380, () => soft(el, 0.95, 750)));
    });
    q.loop(5600);
  }, []);
  useSequence(ref, run);

  return (
    <div ref={ref} className="dgm dgm--upload">
      <div className="dgm__formats">
        <span>JPG</span>
        <span>PNG</span>
        <span>여러 장</span>
      </div>
      <div className="dgm__search">
        <UploadIcon size={14} />
        학습지 사진 2장 업로드
      </div>
      <div className="dgm__stage">
        <div className="dgm__side dgm__side--l" data-side>
          <span className="tag tag--fix">오류 수정</span>
          <b>flews → flew</b>
        </div>
        <div className="dgm__picked" data-picked>
          <span className="dgm__photo" style={{ backgroundImage: `url(${essayUrl})` }} />
          <span className="dgm__cursor" data-cursor>
            <Cursor />
          </span>
        </div>
        <div className="dgm__side dgm__side--r" data-side>
          <span className="tag tag--suggest">개선 제안</span>
          <b>attached → attacked</b>
        </div>
        <div className="dgm__side dgm__side--b" data-side>
          <span className="tag tag--reason">수정 이유</span>
          <b>과거 이야기 → 과거 시제로</b>
        </div>
      </div>
    </div>
  );
}

/* 2. 이어지는 학생 기록 : 버튼 클릭 → 기록 수치가 올라가고 그래프 타일이 튀어나옴 */
function RecordDiagram() {
  const ref = useRef(null);
  const run = useCallback((q, root) => {
    const button = root.querySelector("[data-button]");
    const cursor = root.querySelector("[data-cursor]");
    const stats = root.querySelector("[data-stats]");
    const graphs = [...root.querySelectorAll("[data-graph]")];
    const counts = [...root.querySelectorAll("[data-count]")];
    hide(stats);
    graphs.forEach(hide);
    counts.forEach((el) => {
      el.textContent = "0";
    });

    q.at(700, () => {
      click(cursor, 500);
      press(button, 500);
      q.at(350, () => {
        soft(stats, 0.97, 750);
        counts.forEach((el) => countUp(q, el, 1400));
      });
      graphs.forEach((el, i) => q.at(1100 + i * 320, () => soft(el, 0.95, 650)));
    });
    q.loop(5600);
  }, []);
  useSequence(ref, run);

  return (
    <div ref={ref} className="dgm dgm--record">
      <div className="dgm__button" data-button>
        김민서 학생 기록
        <span className="dgm__cursor dgm__cursor--btn" data-cursor>
          <Cursor />
        </span>
      </div>
      <ul className="dgm__stats" data-stats>
        <li>
          <i className="av">김</i>첨삭 결과물
          <b>
            <span data-count="24">24</span>건
          </b>
        </li>
        <li>
          <i className="av">박</i>이전 담당 첨삭
          <b>
            <span data-count="17">17</span>건
          </b>
        </li>
        <li>
          <i className="av">메</i>상담 메모
          <b>
            <span data-count="9">9</span>건
          </b>
        </li>
      </ul>
      <div className="dgm__graphs">
        <span className="dgm__graph" data-graph>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="14" fill="none" stroke="#e7e9fb" strokeWidth="6" />
            <circle cx="20" cy="20" r="14" fill="none" stroke="#4c5ae0" strokeWidth="6" strokeDasharray="62 88" transform="rotate(-90 20 20)" />
          </svg>
        </span>
        <span className="dgm__graph" data-graph>
          <svg viewBox="0 0 60 36" aria-hidden="true">
            <path d="M4 8 L18 14 L30 12 L42 24 L56 28" fill="none" stroke="#4c5ae0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="dgm__graph" data-graph>
          <svg viewBox="0 0 48 36" aria-hidden="true">
            <rect x="6" y="18" width="7" height="14" rx="2" fill="#4c5ae0" />
            <rect x="17" y="10" width="7" height="22" rx="2" fill="#4c5ae0" />
            <rect x="28" y="14" width="7" height="18" rx="2" fill="#4c5ae0" />
            <rect x="39" y="4" width="7" height="28" rx="2" fill="#4c5ae0" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/* 3. 첨삭 + 관리 한 곳에 : 가운데 카드를 누르면 흩어진 업무 배지가 모여듦 */
const ORBIT = [
  { label: "첨삭", pos: "tl", fx: "70px", fy: "60px" },
  { label: "학생 관리", pos: "tr", fx: "-70px", fy: "60px" },
  { label: "선생님 관리", pos: "bl", fx: "70px", fy: "-60px" },
  { label: "성장 리포트", pos: "br", fx: "-70px", fy: "-60px" },
];

function AllInOneDiagram() {
  const ref = useRef(null);
  const run = useCallback((q, root) => {
    const button = root.querySelector("[data-button]");
    const cursor = root.querySelector("[data-cursor]");
    const badges = [...root.querySelectorAll("[data-badge]")];
    badges.forEach(hide);

    q.at(700, () => {
      click(cursor, 500);
      press(button, 500);
      badges.forEach((el, i) =>
        q.at(400 + i * 320, () => {
          el.animate(
            [
              { opacity: 0, transform: `translate(${el.dataset.fx}, ${el.dataset.fy}) scale(0.86)` },
              { opacity: 1, transform: "translate(0, 0) scale(1)" },
            ],
            { duration: 800, easing: EASE_SOFT, fill: "forwards" }
          );
        })
      );
    });
    q.loop(5800);
  }, []);
  useSequence(ref, run);

  return (
    <div ref={ref} className="dgm dgm--orbit">
      <span className="dgm__ring" aria-hidden="true" />
      <span className="dgm__ring dgm__ring--inner" aria-hidden="true" />
      {ORBIT.map((b) => (
        <span key={b.label} className={`dgm__badge dgm__badge--${b.pos}`} data-badge data-fx={b.fx} data-fy={b.fy}>
          <i />
          {b.label}
        </span>
      ))}
      <div className="dgm__hub">
        <span className="dgm__hub-back" aria-hidden="true" />
        <div className="dgm__hub-card">
          <LogoMark size={34} />
          <b>AUTEDI</b>
          <span className="dgm__hub-btn" data-button>
            한 곳에서
          </span>
          <span className="dgm__cursor dgm__cursor--hub" data-cursor>
            <Cursor />
          </span>
        </div>
      </div>
    </div>
  );
}

const ITEMS = [
  { title: ["사진 한 장으로,", "3분 안에 첨삭 완성"], Diagram: UploadDiagram },
  { title: ["선생님이 바뀌어도,", "학생 기록은 그대로"], Diagram: RecordDiagram },
  { title: ["첨삭과 관리를 한 곳에,", "줄어드는 업무량"], Diagram: AllInOneDiagram },
];

export default function Benefits() {
  return (
    <section id="benefits" className="section benefits">
      <h2 className="type-h1 section__title section__title--center" data-reveal>
        AUTEDI의 AI 첨삭,
        <br />
        무엇이 다른가요?
      </h2>
      <div className="benefits__grid">
        {ITEMS.map(({ title, Diagram }, i) => (
          <article key={title[0]} className="benefit" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="benefit__visual">
              <Diagram />
            </div>
            <h3 className="type-h3 benefit__title">
              {title[0]}
              <br />
              {title[1]}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
