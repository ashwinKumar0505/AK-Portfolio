import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const buildDir = path.join(rootDir, "build");
const ssrDir = path.join(rootDir, "dist-ssr");
const templatePath = path.join(buildDir, "index.html");

const ROUTES = [
  "/",
  "/products/snapcode",
  "/products/tradedia",
  "/products/jobdia",
];

async function prerender() {
  const template = fs.readFileSync(templatePath, "utf8");
  const entryPath = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(entryPath);

  for (const route of ROUTES) {
    const { appHtml, headHtml } = render(route);
    const html = template
      .replace("<!--APP_HEAD-->", headHtml)
      .replace("<!--APP_ROUTE-->", route)
      .replace("<!--APP_HTML-->", appHtml);

    const outFile =
      route === "/"
        ? path.join(buildDir, "index.html")
        : path.join(buildDir, route.replace(/^\//, ""), "index.html");

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, "utf8");
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error("Pre-rendering failed:", err);
  process.exit(1);
});
