import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

// 빌드할 때만 사용 (scripts/prerender.mjs)
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
