import { useCallback, useRef } from "react";
import essayUrl from "../assets/sample-essay.jpg";
import { Check, Cursor, DocIcon, FigmaIcon, InfoIcon, MonitorIcon, XIcon } from "../icons";
import { draw, hide, pop, resetUnderline, rise, soft, underline, useSequence } from "../motion";

/* 각 카드 아래 미니 화면 — Figma 실제 화면을 축소해서 옮김. 카드가 화면에 들어오면 한 번씩 재생 */
function useCardMotion(run) {
  const ref = useRef(null);
  useSequence(ref, run, { watch: "article" });
  return ref;
}

/* 1. 학습지 업로드 — "이렇게 편하게 올린다": PC는 끌어다 놓기, 휴대폰은 QR 찍고 사진 한 장 */
// QR 모양(장식용)
const QR_CELLS = [
  "1110111", "1010101", "1110111", "0001000", "1101011", "0110110", "1011101",
];

function QrArt() {
  return (
    <svg viewBox="0 0 7 7" className="up-qr" aria-hidden="true" shapeRendering="crispEdges">
      {QR_CELLS.flatMap((row, y) =>
        [...row].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#282e3d" /> : null))
      )}
    </svg>
  );
}

function UploadScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const zone = root.querySelector("[data-zone]");
      const file = root.querySelector("[data-file]");
      const dropped = root.querySelector("[data-done]");
      const phone = root.querySelector("[data-phone]");
      const flash = root.querySelector("[data-flash]");
      const sent = root.querySelector("[data-sent]");
      zone.classList.remove("is-over", "is-done");
      [file, dropped, phone, sent].forEach(hide);
      file.style.transform = "translate(0, 0)";
      flash.getAnimations().forEach((a) => a.cancel());

      // PC: 파일을 끌어다 놓기
      q.at(300, () => soft(file, 0.96, 500, 6));
      q.at(800, () => {
        const z = zone.getBoundingClientRect();
        const f = file.getBoundingClientRect();
        const dx = z.left + z.width / 2 - (f.left + f.width / 2);
        const dy = z.top + z.height / 2 - (f.top + f.height / 2);
        file.animate([{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }], {
          duration: 1000,
          easing: "cubic-bezier(0.45, 0, 0.2, 1)",
          fill: "forwards",
        });
        q.at(500, () => zone.classList.add("is-over"));
      });
      q.at(1900, () => {
        file.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
        zone.classList.remove("is-over");
        zone.classList.add("is-done");
        soft(dropped, 0.95, 500, 4);
      });

      // 휴대폰: QR 찍고 사진 한 장
      q.at(500, () => soft(phone, 0.97, 700, 18));
      q.at(1700, () =>
        flash.animate([{ opacity: 0 }, { opacity: 0.85 }, { opacity: 0 }], { duration: 320, easing: "ease-out" })
      );
      q.at(2100, () => soft(sent, 0.95, 500, 4));

      q.loop(5600);
    }, [])
  );

  return (
    <div ref={ref} className="sol sol--upload">
      <div className="up-ways">
        <div className="up-way">
          <div className="up-stage">
            <div className="up-drop" data-zone>
              <span className="up-drop__hint">
                <MonitorIcon size={16} />
                여기에 끌어다 놓으세요
              </span>
              <span className="up-drop__done" data-done>
                <Check size={12} /> 학습지.jpg 업로드 완료
              </span>
            </div>
            <div className="up-file" data-file>
              <span className="up-file__thumb" style={{ backgroundImage: `url(${essayUrl})` }} />
              학습지.jpg
              <span className="up-file__cursor">
                <Cursor />
              </span>
            </div>
          </div>
          <b>PC에서 끌어다 놓기</b>
          <span>파일 찾을 필요 없이 바로</span>
        </div>

        <div className="up-way">
          <div className="up-stage up-stage--phone">
            <div className="up-qrbox">
              <QrArt />
              <em>QR 스캔</em>
            </div>
            <div className="up-phone" data-phone>
              <span className="up-phone__screen" style={{ backgroundImage: `url(${essayUrl})` }}>
                <i className="up-phone__frame" />
                <i className="up-phone__flash" data-flash />
              </span>
              <span className="up-phone__shutter" />
            </div>
            <span className="up-sent" data-sent>
              <Check size={12} /> 전송 완료
            </span>
          </div>
          <b>휴대폰으로 찍어 올리기</b>
          <span>QR 찍고 사진 한 장이면 끝</span>
        </div>
      </div>
    </div>
  );
}

/* 2. 첨삭 설정 (Figma: AI 첨삭 설정) */
const AREAS = [
  { name: "문법 및 철자", level: "Standard" },
  { name: "어휘 및 표현", level: "Advanced" },
  { name: "문장 구성", level: "Standard" },
  { name: "내용 및 요약", level: "Advanced" },
];

function SettingsScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const rows = [...root.querySelectorAll("[data-row]")];
      rows.forEach(hide);
      q.at(300, () => rows.forEach((el, i) => q.at(i * 140, () => rise(el, 0, 8))));
    }, [])
  );

  return (
    <div ref={ref} className="sol sol--settings">
      <b className="sol__title">AI 첨삭 설정</b>
      <div className="sol__info" data-row>
        <InfoIcon />
        <div>
          <b>학생 수준에 맞는 첨삭 강도를 설정해주세요.</b>
          <span>설정한 강도에 따라 AI의 첨삭 범위와 깊이가 달라져요.</span>
        </div>
        <XIcon size={10} />
      </div>
      {AREAS.map((a) => (
        <div key={a.name} className="sol__setting" data-row>
          <span>{a.name}</span>
          <span className="seg2">
            <span className={a.level === "Standard" ? "is-on" : ""}>Standard</span>
            <span className={a.level === "Advanced" ? "is-on" : ""}>Advanced</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* 3. AI 첨삭 · 선생님 검토 (Figma: 첨삭 검토 65) */
function ReviewScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const marks = [...root.querySelectorAll("[data-mark]")];
      const card = root.querySelector("[data-result]");
      marks.forEach(resetUnderline);
      hide(card);
      q.at(300, () => {
        marks.forEach((el, i) => q.at(i * 320, () => underline(q, el)));
        q.at(1100, () => pop(card, 0.95, 500));
      });
    }, [])
  );

  return (
    <div ref={ref} className="sol sol--review">
      <div className="sol__crop">
        <div className="essay essay--crop">
          <img src={essayUrl} alt="" />
          <span className="essay__mark essay__mark--fix" style={{ left: "79.9%", top: "6.8%", width: "9%", height: "2.2%" }} data-mark>
            <i className="essay__line" data-line />
            <em data-label>gathered</em>
          </span>
          <span className="essay__mark essay__mark--fix" style={{ left: "62.5%", top: "13.1%", width: "13.2%", height: "2.4%" }} data-mark>
            <i className="essay__line" data-line />
            <em data-label>adventure</em>
          </span>
          <span className="essay__mark essay__mark--fix" style={{ left: "38.5%", top: "22.8%", width: "7.3%", height: "2.7%" }} data-mark>
            <i className="essay__line" data-line />
            <em data-label>flew</em>
          </span>
        </div>
      </div>
      <div className="ccard ccard--float" data-result>
        <span className="ccard__icon ccard__icon--red">
          <FigmaIcon name="catGrammar" />
        </span>
        <span className="ccard__text">
          <b>
            <FigmaIcon name="arrowRight" /> and little Benjamin flew together
          </b>
          <em>문법 및 철자</em>
        </span>
        <FigmaIcon name="more" className="ccard__more" />
      </div>
    </div>
  );
}

/* 4. 학생별 첨삭 이력 (Figma: 학생 상세 · 첨삭 결과물 / 소개서 10p) */
const HISTORY = [
  { title: "My Favorite Book", teacher: "김지은", date: "2026. 10. 28" },
  { title: "Summer Vacation Diary", teacher: "김지은", date: "2026. 10. 21" },
  { title: "A Letter to My Friend", teacher: "박서준", date: "2026. 10. 14" },
  { title: "Charlotte’s Web Summary", teacher: "박서준", date: "2026. 10. 07" },
];

function HistoryScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const rows = [...root.querySelectorAll("[data-item]")];
      rows.forEach(hide);
      q.at(300, () => rows.forEach((el, i) => q.at(i * 200, () => rise(el, 0, 10))));
    }, [])
  );

  return (
    <div ref={ref} className="sol sol--history">
      <div className="sol__profile">
        <span className="av av--brand">김</span>
        <b>김민서 학생</b>
      </div>
      <div className="sol__tabs">
        <span>성장 리포트</span>
        <span className="is-active">첨삭 결과물</span>
        <span>학생 정보</span>
      </div>
      <div className="sol__table">
        <div className="sol__thead">
          <span>제목</span>
          <span>상태</span>
          <span>담당 선생님</span>
          <span>작성일</span>
        </div>
        {HISTORY.map((h) => (
          <div key={h.title} className="sol__trow" data-item>
            <b>
              <DocIcon size={14} /> {h.title}
            </b>
            <span>완료</span>
            <span>{h.teacher}</span>
            <span>{h.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. 성장 리포트 (Figma: PROGRESS TRACKER · 영역별 오류 감소 추이) */
const SERIES = [
  { name: "문법 및 철자", color: "#4c5ae0", values: [6, 6, 6, 5, 3, 1] },
  { name: "어휘 및 표현", color: "#7b87e9", values: [6, 6, 5, 6, 5, 4] },
  { name: "문장 구성", color: "#1e255f", values: [2, 2, 1, 3, 1, 0] },
  { name: "내용 및 요약", color: "#a7aff0", values: [5, 4, 3, 3, 2, 0] },
];

function ReportScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const lines = [...root.querySelectorAll("[data-line]")];
      const dots = [...root.querySelectorAll("[data-dot]")];
      lines.forEach((l) => {
        l.getAnimations().forEach((a) => a.cancel());
        l.style.strokeDashoffset = "1";
      });
      dots.forEach(hide);
      q.at(300, () => {
        lines.forEach((l, i) => q.at(i * 140, () => draw(l, 1100)));
        q.at(700, () => dots.forEach((el, i) => q.at(i * 25, () => pop(el, 0.4, 260))));
      });
    }, [])
  );

  const x = (i) => 36 + i * 56;
  const y = (v) => 128 - v * 18;

  return (
    <div ref={ref} className="sol sol--report">
      <div className="sol__chart-head">
        <b>PROGRESS TRACKER · 영역별 오류 감소 추이</b>
        <span className="sol__select">최근 3개월</span>
      </div>
      <div className="sol__legend">
        <span className="sol__legend-all">전체</span>
        {SERIES.map((s) => (
          <span key={s.name}>
            <i style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 340 146" className="sol__svg" aria-hidden="true">
        {[0, 2, 4, 6].map((v) => (
          <g key={v}>
            <line x1="26" x2="330" y1={y(v)} y2={y(v)} stroke="#e5e7ef" />
            <text x="12" y={y(v) + 3} fontSize="8" fill="#9ca3b5">
              {v}
            </text>
          </g>
        ))}
        {SERIES.map((s) => (
          <g key={s.name}>
            <path
              data-line
              pathLength="1"
              d={`M${s.values.map((v, i) => `${x(i)} ${y(v)}`).join(" L")}`}
              fill="none"
              stroke={s.color}
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeDasharray="1"
              strokeDashoffset="0"
            />
            {s.values.map((v, i) => (
              <circle key={i} data-dot cx={x(i)} cy={y(v)} r="2.6" fill={s.color} />
            ))}
          </g>
        ))}
      </svg>
      <p className="sol__hint">
        <InfoIcon size={11} /> 그래프를 클릭하면 날짜별 상세 기록을 확인할 수 있어요.
      </p>
    </div>
  );
}

/* 6. 선생님 관리 (Figma: 선생님 관리) */
const TEACHERS = [
  { name: "김지은", status: "가입 완료" },
  { name: "이하늘", status: "가입 대기" },
  { name: "정다은", status: "가입 완료" },
  { name: "박서준", status: "퇴사" },
];

function ManageScreen() {
  const ref = useCardMotion(
    useCallback((q, root) => {
      const head = root.querySelector("[data-step]");
      const cards = [...root.querySelectorAll("[data-item]")];
      hide(head);
      cards.forEach(hide);
      q.at(300, () => {
        pop(head, 0.85);
        cards.forEach((el, i) => q.at(250 + i * 180, () => rise(el, 0, 10)));
      });
    }, [])
  );

  return (
    <div ref={ref} className="sol sol--manage">
      <div className="sol__manage-head">
        <b>
          선생님 관리 <em>총 12명</em>
        </b>
        <span className="sol__invite" data-step>
          + 선생님 초대
        </span>
      </div>
      <div className="sol__teachers">
        {TEACHERS.map((t) => (
          <div key={t.name} className={`sol__teacher${t.status === "퇴사" ? " is-left" : ""}`} data-item>
            <span className="av av--brand av--lg">{t.name[0]}</span>
            <span>
              <b>{t.name} 선생님</b>
              <em className={t.status === "가입 대기" ? "is-wait" : ""}>{t.status}</em>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const FEATURES = [
  {
    title: "학습지 업로드",
    desc: "PC에선 끌어다 놓기만, 휴대폰으론 QR 찍고 사진 한 장이면 끝. 따로 타이핑할 필요 없어요.",
    Screen: UploadScreen,
  },
  {
    title: "첨삭 설정",
    desc: "4개 영역은 고정하고 강도만 학생에 맞게. 직전 설정을 기억해 매번 고를 필요가 없어요.",
    Screen: SettingsScreen,
  },
  {
    title: "AI 첨삭 · 선생님 검토",
    desc: "AI가 사진 위에 오류 수정과 개선 제안을 표시하고, 선생님이 검토해 확정해요.",
    Screen: ReviewScreen,
  },
  {
    title: "학생별 첨삭 이력",
    desc: "완료한 첨삭은 학생 프로필에 자동으로 쌓여요. 담당 선생님이 바뀌어도 이력은 그대로.",
    Screen: HistoryScreen,
  },
  {
    title: "성장 리포트",
    desc: "영역별 오류 변화를 한 그래프로. 기간을 바꿔가며 학생이 어디서 늘었는지 확인해요.",
    Screen: ReportScreen,
  },
  {
    title: "선생님 관리",
    desc: "이메일로 초대하고 가입·퇴사 상태를 한눈에. 퇴사 처리 후에도 첨삭 기록은 보존돼요.",
    Screen: ManageScreen,
  },
];

export default function Features() {
  return (
    <section id="features" className="section section--surface features">
      <div className="container">
        <h2 className="type-h1 section__title" data-reveal>
          첨삭 업무 전체를,
          <br />
          하나의 서비스에서 끝내세요.
        </h2>
        <div className="features__grid">
          {FEATURES.map(({ title, desc, Screen }, i) => (
            <article key={title} className="feature" data-reveal style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <div className="feature__text">
                <h3 className="type-h3 feature__title">{title}</h3>
                <p className="type-body feature__desc">{desc}</p>
              </div>
              <div className="feature__screen">
                <Screen />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
