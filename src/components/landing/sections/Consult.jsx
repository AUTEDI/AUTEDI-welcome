import { ArrowUpRight, Check } from "../icons";
import { TALLY_EMBED_URL, TALLY_URL, external } from "../config";

/*
 * Tally 폼을 페이지 안에 바로 띄움.
 * 카드 높이를 왼쪽 내용과 위·아래 맞추고, 폼이 더 길면 폼 안에서 스크롤됨.
 * 폼 맨 위의 로고·여백은 Tally 임베드 옵션으로 못 빼서 위로 밀어 올려 가림 (landing.css --tally-crop).
 */
function TallyEmbed() {
  return (
    <div className="consult__tally">
      <iframe src={TALLY_EMBED_URL} title="AUTEDI 무료 상담 신청" loading="lazy" frameBorder="0" />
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
              <TallyEmbed />
              <a href={TALLY_URL} className="consult__open" {...external}>
                폼이 안 보이면 새 창에서 열기 <ArrowUpRight size={14} />
              </a>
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
