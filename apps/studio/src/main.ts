import { mountStudioApp } from "./mountStudioApp";

const root = document.querySelector<HTMLElement>("#studio-root");

if (!root) {
  throw new Error("Studio root element not found.");
}

mountStudioApp(root);
