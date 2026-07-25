import { BasicMaterial, Camera2D, Canvas, Circle, Line, Rect, Scene, Text2D } from "raw2d";
import type { SiteTheme } from "../SiteTheme.type";
import type { HomeTextAlignment } from "./HomePage.type";

const width = 720;
const height = 430;
const frame = { left: 150, right: 570, top: 148, bottom: 270 } as const;

export function mountHomeDemo(root: HTMLElement): (theme: SiteTheme) => void {
  const canvas = root.querySelector<HTMLCanvasElement>("[data-home-canvas]");
  const code = root.querySelector<HTMLElement>("[data-home-code]");
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-home-align]");
  const installButton = root.querySelector<HTMLButtonElement>("[data-copy-install]");

  if (!canvas || !code) {
    throw new Error("Raw2D home demo is incomplete.");
  }

  let activeAlignment: HomeTextAlignment = "center";
  let activeTheme: SiteTheme = "dark";

  const render = (alignment: HomeTextAlignment): void => {
    activeAlignment = alignment;
    renderScene(canvas, activeAlignment, activeTheme);
    code.textContent = createCodeExample(alignment);
    buttons.forEach((button) => {
      const isActive = button.dataset.homeAlign === alignment;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => render(readAlignment(button.dataset.homeAlign)));
  });
  installButton?.addEventListener("click", () => void copyInstallCommand(root));
  render(activeAlignment);

  return (theme: SiteTheme): void => {
    activeTheme = theme;
    render(activeAlignment);
  };
}

async function copyInstallCommand(root: HTMLElement): Promise<void> {
  const status = root.querySelector<HTMLElement>("[data-install-status]");

  try {
    await navigator.clipboard.writeText("npm install raw2d");
    status?.replaceChildren("Copied");
  } catch {
    status?.replaceChildren("Copy blocked");
  }
}

function renderScene(canvas: HTMLCanvasElement, alignment: HomeTextAlignment, theme: SiteTheme): void {
  const foreground = theme === "light" ? "#0d0d0d" : "#fcfcfc";
  const background = theme === "light" ? "#ffffff" : "#111111";
  const gridColor = theme === "light" ? "rgba(13, 13, 13, 0.08)" : "rgba(252, 252, 252, 0.1)";
  const renderer = new Canvas({ canvas, width, height, pixelRatio: 1, backgroundColor: background });
  const scene = new Scene();
  const camera = new Camera2D();
  const grid = new BasicMaterial({ strokeColor: gridColor, lineWidth: 1 });

  for (let x = 0; x <= width; x += 60) {
    scene.add(new Line({ endX: x, endY: height, startX: x, startY: 0, material: grid }));
  }
  for (let y = 0; y <= height; y += 60) {
    scene.add(new Line({ endX: width, endY: y, startX: 0, startY: y, material: grid }));
  }

  scene.add(new Circle({ x: 105, y: 80, radius: 40, material: new BasicMaterial({ fillColor: "#0169cc" }) }));
  scene.add(new Rect({ x: 545, y: 315, width: 100, height: 64, rotation: -0.12, material: new BasicMaterial({ fillColor: foreground }) }));
  addSelection(scene);
  scene.add(new Text2D({
    x: alignment === "left" ? 184 : alignment === "right" ? 536 : 360,
    y: 209,
    text: "Build with control",
    font: "600 44px Inter, sans-serif",
    align: alignment,
    baseline: "middle",
    origin: alignment,
    material: new BasicMaterial({ fillColor: foreground })
  }));

  renderer.render(scene, camera);
  canvas.style.width = "100%";
  canvas.style.height = "auto";
}

function addSelection(scene: Scene): void {
  const border = new BasicMaterial({ strokeColor: "#0169cc", lineWidth: 2 });
  const handle = new BasicMaterial({ fillColor: "#0169cc" });

  scene.add(new Line({ startX: frame.left, startY: frame.top, endX: frame.right, endY: frame.top, material: border }));
  scene.add(new Line({ startX: frame.right, startY: frame.top, endX: frame.right, endY: frame.bottom, material: border }));
  scene.add(new Line({ startX: frame.right, startY: frame.bottom, endX: frame.left, endY: frame.bottom, material: border }));
  scene.add(new Line({ startX: frame.left, startY: frame.bottom, endX: frame.left, endY: frame.top, material: border }));
  for (const [x, y] of [[frame.left, frame.top], [frame.right, frame.top], [frame.right, frame.bottom], [frame.left, frame.bottom]] as const) {
    scene.add(new Rect({ x: x - 5, y: y - 5, width: 10, height: 10, material: handle }));
  }
}

function createCodeExample(alignment: HomeTextAlignment): string {
  return `const label = new Text2D({
  x: ${alignment === "left" ? 184 : alignment === "right" ? 536 : 360}, y: 209,
  text: "Build with control",
  align: "${alignment}",
  baseline: "middle",
  origin: "${alignment}",
  font: "600 44px Inter"
});

scene.add(label);
renderer.render(scene, camera);`;
}

function readAlignment(value: string | undefined): HomeTextAlignment {
  return value === "left" || value === "right" ? value : "center";
}
