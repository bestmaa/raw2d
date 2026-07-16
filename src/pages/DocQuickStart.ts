import type { DocQuickStartOptions } from "./DocQuickStart.type";
import { topics } from "./DocTopics";

const paths = [
  { topicId: "beginner-path", icon: "01", title: "Build your first scene", body: "Canvas, Scene, Camera2D, shapes, and your first render.", meta: "10 practical steps" },
  { topicId: "examples", icon: "02", title: "Learn from working examples", body: "Open complete Canvas, WebGL, sprite, text, effects, and interaction apps.", meta: "Copy and run" },
  { href: "/studio", icon: "03", title: "Create visually in Studio", body: "Draw, resize, group, import images, and watch Raw2D code update live.", meta: "No setup needed" },
  { topicId: "react-beta-guide", icon: "04", title: "Use Raw2D with React", body: "Choose the simple adapter or the Fiber renderer with clear boundaries.", meta: "React 19 ready" }
] as const;

export function createDocQuickStart(options: DocQuickStartOptions): HTMLElement {
  const section = document.createElement("section");
  const header = document.createElement("div");
  const title = document.createElement("h2");
  const body = document.createElement("p");
  const grid = document.createElement("div");

  section.className = "doc-quick-start";
  header.className = "doc-quick-start-header";
  title.textContent = options.language === "hi" ? "Aap kya banana chahte hain?" : "What do you want to build?";
  body.textContent = options.language === "hi"
    ? "Ek path choose karein. Har path working code aur live output tak le jata hai."
    : "Choose a path. Every path leads to working code and a visible result.";
  grid.className = "doc-path-grid";
  header.append(title, body);
  grid.append(...paths.map((path) => createPathCard(path, options)));
  section.append(header, grid);
  return section;
}

function createPathCard(path: (typeof paths)[number], options: DocQuickStartOptions): HTMLElement {
  const card = document.createElement("button");
  const index = document.createElement("span");
  const title = document.createElement("strong");
  const body = document.createElement("span");
  const meta = document.createElement("small");

  card.type = "button";
  card.className = "doc-path-card";
  index.className = "doc-path-index";
  index.textContent = path.icon;
  title.textContent = path.title;
  body.textContent = path.body;
  meta.textContent = `${path.meta} →`;
  card.append(index, title, body, meta);
  card.addEventListener("click", () => openPath(path, options));
  return card;
}

function openPath(path: (typeof paths)[number], options: DocQuickStartOptions): void {
  if ("href" in path) {
    window.location.href = path.href;
    return;
  }

  const topic = topics.find((candidate) => candidate.id === path.topicId);
  if (topic) options.onSelect(topic);
}
