import { StudioApp } from "./StudioApp";
import "./style.css";
import "./assets.css";
import "./navigation.css";
import "./properties.css";
import "./responsive.css";
import "./theme.css";

export function mountStudioApp(root: HTMLElement): StudioApp {
  const app = new StudioApp({ root });
  app.mount();
  return app;
}
