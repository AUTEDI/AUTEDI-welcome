import "./landing.css";
import { Logo } from "./icons";
import { PRIVACY_SECTIONS } from "./privacyContent";
import Footer from "./sections/Footer";

function Block({ block }) {
  if (block.type === "p") return <p>{block.text}</p>;
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="privacy__table">
      <table className={block.head.length > 2 ? "is-wide" : ""}>
        <thead>
          <tr>
            {block.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Privacy() {
  return (
    <div className="lp">
      <header className="privacy__bar">
        <div>
          <a href="#top" aria-label="AUTEDI 홈">
            <Logo />
          </a>
          <a href="#top" className="btn btn--outline btn--sm">
            홈으로
          </a>
        </div>
      </header>
      <main className="privacy">
        <h1 className="type-h2">개인정보 처리방침</h1>
        {PRIVACY_SECTIONS.map((section, i) => (
          <section key={section.title || "intro"}>
            {section.title && <h2>{section.title}</h2>}
            {section.blocks.map((block, j) => (
              <Block key={`${i}-${j}`} block={block} />
            ))}
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
