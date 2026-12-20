import { Logo } from "../icons";
import { BIZ_INFO_URL, BUSINESS, LEGAL_LINKS, external } from "../config";

// 값이 비어 있으면 눈에 띄게 표시
const show = (value) => value || "[입력 필요]";

/* 상담 섹션 바로 아래에 붙는 법정 정보 푸터 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <Logo light />
          <div className="footer__legal-links">
            <a href={LEGAL_LINKS.terms}>이용약관</a>
            <a href={LEGAL_LINKS.privacy} className="is-strong">
              개인정보처리방침
            </a>
            <a href={BIZ_INFO_URL} {...external}>
              사업자정보확인
            </a>
          </div>
        </div>

        <dl className="footer__biz">
          <div>
            <dt>상호</dt>
            <dd>{show(BUSINESS.companyName)}</dd>
          </div>
          <div>
            <dt>대표자</dt>
            <dd>{show(BUSINESS.ceo)}</dd>
          </div>
          <div>
            <dt>사업자등록번호</dt>
            <dd>{show(BUSINESS.bizNo)}</dd>
          </div>
          <div>
            <dt>통신판매업 신고번호</dt>
            <dd>{show(BUSINESS.mailOrderNo)}</dd>
          </div>
          <div>
            <dt>주소</dt>
            <dd>{show(BUSINESS.address)}</dd>
          </div>
          <div>
            <dt>연락처</dt>
            <dd>
              {show(BUSINESS.phone)} · {show(BUSINESS.email)}
            </dd>
          </div>
          <div>
            <dt>호스팅 제공자</dt>
            <dd>{show(BUSINESS.hosting)}</dd>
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
