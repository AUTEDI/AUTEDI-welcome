import { useEffect, useState } from "react";
import { Logo } from "../icons";
import { BUSINESS, PRIVACY_HASH } from "../config";

const BUILD_YEAR = __BUILD_YEAR__; // vite.config.js 의 define

/* 상담 섹션 바로 아래에 붙는 법정 정보 푸터 */
export default function Footer() {
  // 빌드한 해가 HTML 에 들어가 있으므로, 해가 바뀌면 화면이 붙은 뒤 올해로 고침
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <Logo light />
          <div className="footer__legal-links">
            <a href={PRIVACY_HASH} className="is-strong">
              개인정보처리방침
            </a>
          </div>
        </div>

        <dl className="footer__biz">
          <div>
            <dt>상호</dt>
            <dd>{BUSINESS.companyName}</dd>
          </div>
          <div>
            <dt>대표자</dt>
            <dd>{BUSINESS.ceo}</dd>
          </div>
          <div>
            <dt>사업자등록번호</dt>
            <dd>{BUSINESS.bizNo}</dd>
          </div>
          <div>
            <dt>주소</dt>
            <dd>{BUSINESS.address}</dd>
          </div>
          <div>
            <dt>연락처</dt>
            <dd>
              {BUSINESS.phone} · {BUSINESS.email}
            </dd>
          </div>
          <div>
            <dt>호스팅 제공자</dt>
            <dd>{BUSINESS.hosting}</dd>
          </div>
        </dl>

        <div className="footer__end">
          <p>
            Copyright © {year} {BUSINESS.companyName}. All rights reserved.
          </p>
          <p className="footer__motto">Clarity with Care</p>
        </div>
      </div>
    </footer>
  );
}
