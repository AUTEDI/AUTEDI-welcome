// 랜딩 모션 유틸 — 라이브러리 없이 IntersectionObserver + Web Animations API 로만 구현
import { useEffect, useLayoutEffect } from "react";

// 빌드할 때 HTML 을 미리 만드는 환경(window 없음)에서는 useLayoutEffect 경고가 나므로 바꿔 씀
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const EASE_POP = "cubic-bezier(0.2, 1.35, 0.36, 1)";
export const EASE_RISE = "cubic-bezier(0.2, 1.2, 0.36, 1)";
export const EASE_OUT = "cubic-bezier(0.12, 0.23, 0.5, 1)";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- 스크롤 등장 (data-reveal) ---------- */
// 페이지 루트에서 한 번 호출. data-reveal 요소가 화면에 들어오면 .is-revealed 추가
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    root.classList.add("motion-ready");
    const targets = root.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rootRef]);
}

/* ---------- 마키(흘러가는 띠) ---------- */
// 내용이 두 벌 들어있는 트랙의 절반 길이 / 속도(px/s) = 한 바퀴 시간
export function useMarquee(trackRef, { axis = "x", speed = 50 } = {}) {
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const update = () => {
      const half = (axis === "x" ? track.scrollWidth : track.scrollHeight) / 2;
      if (half > 0) track.style.setProperty("--marquee-duration", `${half / speed}s`);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [trackRef, axis, speed]);
}

/* ---------- 화면에 보일 때만 도는 시퀀스 ---------- */
// run(q, root) 안에서 q.at(ms, fn) 으로 예약. q.loop(ms) 로 처음부터 다시.
// 화면 밖으로 나가면 예약된 타이머·애니메이션 전부 정리.
export function useSequence(rootRef, run, { watch } = {}) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    let timers = [];
    let frames = [];
    let stopped = true;

    const q = {
      at(ms, fn) {
        timers.push(
          window.setTimeout(() => {
            if (!stopped) fn();
          }, ms)
        );
      },
      frame(fn) {
        frames.push(window.requestAnimationFrame(fn));
      },
      get stopped() {
        return stopped;
      },
      loop(ms) {
        q.at(ms, start);
      },
    };

    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      frames.forEach((f) => window.cancelAnimationFrame(f));
      timers = [];
      frames = [];
    };

    function start() {
      clear();
      run(q, root);
    }

    const target = watch ? root.closest(watch) || root : root;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        clear();
        if (!entry.isIntersecting) {
          stopped = true;
          return;
        }
        stopped = false;
        start();
      });
    });
    observer.observe(target);

    return () => {
      stopped = true;
      clear();
      observer.disconnect();
    };
  }, [rootRef, run, watch]);
}

/* ---------- 개별 동작 ---------- */
const isEl = (el) => el instanceof Element;

// 숨겨두기 (시퀀스 시작 전 초기화)
export function hide(el) {
  if (!isEl(el)) return;
  el.getAnimations().forEach((a) => a.cancel());
  el.style.opacity = "0";
}

// 통통 튀며 나타나기
export function pop(el, from = 0.9, duration = 400) {
  if (!isEl(el)) return;
  el.animate(
    [
      { opacity: 0, transform: `scale(${from})` },
      { opacity: 1, transform: "scale(1.03)", offset: 0.7 },
      { opacity: 1, transform: "scale(1)" },
    ],
    { duration, easing: EASE_POP, fill: "forwards" }
  );
}

// 부드럽게 나타나기 (튕김 없이, 천천히)
export const EASE_SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

export function soft(el, from = 0.96, duration = 700, y = 6) {
  if (!isEl(el)) return;
  el.animate(
    [
      { opacity: 0, transform: `translateY(${y}px) scale(${from})` },
      { opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    { duration, easing: EASE_SOFT, fill: "forwards" }
  );
}

// 살짝 아래(또는 옆)에서 올라오며 나타나기
export function rise(el, x = 0, y = 8, duration = 400) {
  if (!isEl(el)) return;
  el.animate(
    [
      { opacity: 0, transform: `translate(${x}px, ${y}px) scale(0.94)` },
      { opacity: 1, transform: "translate(0, 0) scale(1)" },
    ],
    { duration, easing: EASE_RISE, fill: "forwards" }
  );
}

// 버튼 눌림
export function press(el, duration = 320) {
  if (!isEl(el)) return;
  el.animate(
    [{ transform: "scale(1)" }, { transform: "scale(0.94)", offset: 0.4 }, { transform: "scale(1)" }],
    { duration, easing: "ease" }
  );
}

// 커서 클릭
export function click(cursor, duration = 320) {
  if (!isEl(cursor)) return;
  cursor.animate(
    [{ transform: "none" }, { transform: "translate(1px, 3px) scale(0.88)" }, { transform: "none" }],
    { duration, easing: "ease" }
  );
}

// 가로 막대 채우기
export function grow(el, duration = 600) {
  if (!isEl(el)) return;
  el.getAnimations().forEach((a) => a.cancel());
  el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
    duration,
    easing: "cubic-bezier(0.2, 1, 0.3, 1)",
    fill: "forwards",
  });
}

// 숫자 올라가기
export function countUp(q, el, duration = 700) {
  if (!isEl(el)) return;
  const to = Number(el.getAttribute("data-count"));
  const startAt = performance.now();
  const tick = (now) => {
    if (q.stopped) return;
    const t = Math.min(1, (now - startAt) / duration);
    const eased = 1 - (1 - t) ** 3;
    el.textContent = String(Math.round(to * eased));
    if (t < 1) q.frame(tick);
  };
  q.frame(tick);
}

// 글자 타이핑
export function typeText(q, el, duration = 600) {
  if (!isEl(el)) return;
  const chars = [...(el.getAttribute("data-typed") || "")];
  if (!chars.length) return;
  el.textContent = "";
  const step = duration / chars.length;
  chars.forEach((_, i) => {
    q.at(Math.round(i * step), () => {
      el.textContent = chars.slice(0, i + 1).join("");
    });
  });
}

// SVG 선 그리기 (pathLength="1" 인 path)
export function draw(el, duration = 900) {
  if (!isEl(el)) return;
  el.getAnimations().forEach((a) => a.cancel());
  el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
    duration,
    easing: "cubic-bezier(0.3, 0.7, 0.2, 1)",
    fill: "forwards",
  });
}

// 커서를 target 요소 위치로 이동 (frame 기준 좌표)
export function moveCursor(cursor, target, frame, duration = 700, offset = { x: 0.5, y: 0.6 }) {
  if (!isEl(cursor) || !isEl(target) || !isEl(frame)) return;
  const f = frame.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const scale = f.width / frame.offsetWidth || 1; // 프레임이 transform: scale 된 경우 보정
  const x = (t.left - f.left + t.width * offset.x) / scale;
  const y = (t.top - f.top + t.height * offset.y) / scale;
  const from = cursor.style.transform || "translate(0px, 0px)";
  const to = `translate(${x}px, ${y}px)`;
  cursor.animate([{ transform: from }, { transform: to }], {
    duration,
    easing: "cubic-bezier(0.45, 0, 0.2, 1)",
    fill: "forwards",
  });
  cursor.style.transform = to;
}

export function setCursor(cursor, x, y) {
  if (!isEl(cursor)) return;
  cursor.getAnimations().forEach((a) => a.cancel());
  cursor.style.transform = `translate(${x}px, ${y}px)`;
}

/* ---------- 사진 위 첨삭 밑줄: 펜으로 긋듯 왼쪽→오른쪽, 다 그은 뒤 수정 글자가 떠오름 ---------- */
export function resetUnderline(mark) {
  if (!isEl(mark)) return;
  const line = mark.querySelector("[data-line]");
  const label = mark.querySelector("[data-label]");
  [line, label].forEach((el) => el && el.getAnimations().forEach((a) => a.cancel()));
  if (line) line.style.transform = "scaleX(0)";
  if (label) label.style.opacity = "0";
}

export function underline(q, mark, duration = 520) {
  if (!isEl(mark)) return;
  const line = mark.querySelector("[data-line]");
  const label = mark.querySelector("[data-label]");
  if (line) {
    line.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration,
      easing: "cubic-bezier(0.45, 0.05, 0.25, 1)",
      fill: "forwards",
    });
  }
  if (label) {
    q.at(duration - 120, () =>
      label.animate(
        [
          { opacity: 0, transform: "translateY(4px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      )
    );
  }
}
