import { Logo } from "../icons";
import { BUSINESS, PRIVACY_HASH } from "../config";

/* 상담 섹션 바로 아래에 붙는 법정 정보 푸터 */
export default function Footer() {
  const year = new Date().getFullYear();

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
