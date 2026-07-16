import type { DocLanguage, DocTopic } from "./DocPage.type";

export interface DocQuickStartOptions {
  readonly language: DocLanguage;
  readonly onSelect: (topic: DocTopic) => void;
}
