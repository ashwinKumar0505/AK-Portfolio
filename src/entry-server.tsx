import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { getSeoForPath, renderHeadTags } from "./utils/seo";

export function render(url: string) {
  const appHtml = renderToString(
    <StrictMode>
      <StaticRouter
        location={url}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <App />
      </StaticRouter>
    </StrictMode>
  );

  const seo = getSeoForPath(url);
  const headHtml = renderHeadTags(seo);

  return { appHtml, headHtml };
}
