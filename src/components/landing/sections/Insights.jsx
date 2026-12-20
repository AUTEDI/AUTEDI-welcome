import { useRef } from "react";
import essayUrl from "../assets/sample-essay.jpg";
import { Check, FigmaIcon } from "../icons";
import { useMarquee } from "../motion";

/* 1. 4개 영역 고정 기준 — 태그 구름 */
const AREA_TAGS = ["문법 및 철자", "어휘 및 표현", "문장 구성", "내용 및 요약"];
const DETAIL_TAGS = [
  "동사 형태",
  "수일치",
  "시제",
  "관사",
  "전치사",
  "철자",
  "단어 선택",
  "자연스러운 표현",
  "어순",
  "연결어",
  "문단 흐름",
  "주제 문장",
  "요약 정확도",
  "세부 내용",
];

function AreaTags() {
  return (
    <div className="ins ins--tags">
      <div className="ins__tags">
        {AREA_TAGS.map((t) => (
          <span key={t} className="chip chip--on">
            {t}
          </span>
        ))}
        {DETAIL_TAGS.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 2. AI 인사이트 — Figma 학생 상세 · 성장 리포트의 AI 인사이트 카드 */
const INSIGHTS = [
  { icon: "catGrammar", title: "시제 불일치", desc: "시간의 흐름에 맞는 시제 선택 오류가 나타났어요." },
  { icon: "catContent", title: "근거 문장 구체화", desc: "본론에서 주장을 뒷받침하는 구체적인 근거가 부족해요." },
  { icon: "catStructure", title: "접속사 다양화", desc: "however, for example 외 다양한 접속사 연습이 필요해요." },
];

function InsightCards() {
  return (
    <div className="ins ins--insight">
      <div className="ins__card">
        <div className="ins__card-head">
          <b>AI 인사이트</b>
          <span>↻ 업데이트</span>
        </div>
        <ul>
          {INSIGHTS.map((it) => (
            <li key={it.title}>
              <span className="ins__ficon">
                <FigmaIcon name={it.icon} />
              </span>
              <span>
                <b>{it.title}</b>
                <em>{it.desc}</em>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* 3. 100단어당 오류 수 — 4개 영역 미니 차트 */
const SPARKS = [
  { name: "문법 및 철자", d: "M4 6 L20 12 L36 10 L52 20 L68 24", v: "2.8", color: "#4c5ae0" },
  { name: "어휘 및 표현", d: "M4 10 L20 9 L36 14 L52 15 L68 19", v: "1.9", color: "#7b87e9" },
  { name: "문장 구성", d: "M4 8 L20 14 L36 12 L52 16 L68 18", v: "2.1", color: "#1e255f" },
  { name: "내용 및 요약", d: "M4 14 L20 13 L36 17 L52 18 L68 22", v: "1.2", color: "#a7aff0" },
];

function AreaSparks() {
  return (
    <div className="ins ins--sparks">
      <div className="ins__panel">
        <div className="ins__panel-head">
          <b>김민서 · 성장 리포트</b>
          <span>최근 3개월</span>
        </div>
        {SPARKS.map((s) => (
          <div key={s.name} className="ins__spark">
            <span>{s.name}</span>
            <svg viewBox="0 0 72 28" aria-hidden="true">
              <path d={s.d} fill="none" stroke={s.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <b>{s.v}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. 원본은 그대로 — 원본 사진 위에 별도 레이어로 표시 */
function LayerView() {
  return (
    <div className="ins ins--layers">
      <div className="ins__layer ins__layer--base">
        <span className="ins__layer-label">원본 학습지</span>
        <span className="ins__photo" style={{ backgroundImage: `url(${essayUrl})` }} />
      </div>
      <div className="ins__layer ins__layer--ai">
        <span className="ins__layer-label ins__layer-label--ai">AI 첨삭 레이어</span>
        <span className="ins__ai-mark" style={{ left: "70%", top: "34%", width: "20%" }}>
          <em>gathered</em>
        </span>
        <span className="ins__ai-mark" style={{ left: "52%", top: "62%", width: "26%" }}>
          <em>adventure</em>
        </span>
      </div>
    </div>
  );
}

/* 5. 학생별 자동 누적 — 세로로 흐르는 학생 목록 */
const STUDENTS = [
  { name: "김민서", info: "초등 5학년 · Dream A" },
  { name: "이서윤", info: "초등 6학년 · Dream B" },
  { name: "박도윤", info: "중등 1학년 · Star A" },
  { name: "최하린", info: "초등 4학년 · Dream A" },
  { name: "정우진", info: "중등 2학년 · Star B" },
];

function StudentFeed() {
  const trackRef = useRef(null);
  useMarquee(trackRef, { axis: "y", speed: 22 });
  const list = [...STUDENTS, ...STUDENTS];
  return (
    <div className="ins ins--feed">
      <div className="ins__feed-viewport">
        <div ref={trackRef} className="ins__feed marquee-y">
          {list.map((s, i) => (
            <div key={`${s.name}-${i}`} className="ins__student" aria-hidden={i >= STUDENTS.length}>
              <span className="av">{s.name[0]}</span>
              <b>{s.name}</b>
              <em>{s.info}</em>
              <span className="status status--on">자동 누적 중</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 6. 권한 분리 */
function Permissions() {
  return (
    <div className="ins ins--perm">
      <div className="ins__role">
        <b>원장님 계정</b>
        <ul>
          <li>
            <Check size={12} /> AI 첨삭 · 학생 관리
          </li>
          <li>
            <Check size={12} /> 선생님 관리
          </li>
          <li>
            <Check size={12} /> 선생님별 첨삭 현황
          </li>
        </ul>
      </div>
      <div className="ins__role ins__role--teacher">
        <b>선생님 계정</b>
        <ul>
          <li>
            <Check size={12} /> AI 첨삭 · 학생 관리
          </li>
          <li className="is-off">선생님 관리 메뉴 숨김</li>
        </ul>
      </div>
      <span className="ins__badge ins__badge--bottom">기관마다 학생·선생님·첨삭 데이터 분리</span>
    </div>
  );
}

const CARDS = [
  { title: "4개 영역 고정 기준", desc: "모든 선생님이 같은 기준으로 첨삭하고, 같은 기준으로 기록이 남아요", Visual: AreaTags },
  { title: "AI 인사이트", desc: "반복되는 실수와 우선 학습 영역, 다음 수업 코칭 포인트까지", Visual: InsightCards },
  { title: "100단어당 오류 수", desc: "글 길이가 달라도 비교할 수 있게 보정한 영역별 변화 그래프", Visual: AreaSparks },
  { title: "원본은 그대로", desc: "AI 첨삭은 원본 위 별도 레이어로 표시돼 학습지가 보존돼요", Visual: LayerView },
  { title: "학생별 자동 누적", desc: "최종 저장한 첨삭이 학생마다 쌓여 인수인계 없이 이어서 지도", Visual: StudentFeed },
  { title: "안심하고 쓰는 권한 구조", desc: "선생님 관리는 원장님 계정에만, 데이터는 기관마다 분리", Visual: Permissions },
];

export default function Insights() {
  return (
    <section id="insights" className="section section--surface insights">
      <div className="container">
        <h2 className="type-h1 section__title" data-reveal>
          쌓인 첨삭 기록으로,
          <br />
          학생의 성장을 깊이 읽어보세요
        </h2>
        <div className="insights__grid">
          {CARDS.map(({ title, desc, Visual }, i) => (
            <article key={title} className="insight" data-reveal style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <div className="insight__visual">
                <Visual />
              </div>
              <h3 className="type-h3 insight__title">{title}</h3>
              <p className="type-body insight__desc">{desc}</p>
            </article>
          ))}
        </div>
        <p className="note">* 카드 속 화면과 수치는 이해를 돕기 위한 예시예요.</p>
      </div>
    </section>
  );
}
