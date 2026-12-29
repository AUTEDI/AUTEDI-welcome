import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// 배포본은 본문이 HTML 에 미리 들어 있음 (scripts/prerender.mjs). 개발 서버는 빈 화면에서 시작
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
