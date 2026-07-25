import type { DocSection } from "./DocPage.type";

export const studioTopicCopy = {
  "studio-shell": {
    label: "Studio Overview",
    title: "Raw2D Studio Overview",
    description: "Working visual editor me scene create, edit, save aur public Raw2D code export karein."
  }
} as const;

const studioSectionCopy: Readonly<Record<string, Readonly<Record<string, { readonly title: string; readonly body: string }>>>> = {
  "recipe-studio-code": {
    "Open The Real Editor": {
      title: "Real Editor Kholein",
      body: "Public /studio route par wahi tested editor chalta hai jo local development me use hota hai. Yahin se visual scene banakar live Raw2D code dekh sakte hain."
    },
    "Build And Inspect": {
      title: "Banayein Aur Inspect Karein",
      body: "Rectangle, Circle, Line, Text ya Image add karein. Object body drag karne se x/y badlenge; connected corner handle drag karne se size ya text font badlega. Properties me exact values aur Text Align edit karein."
    },
    "Export Public Code": {
      title: "Public Code Export Karein",
      body: "Save JSON editable .raw2d.json project file deta hai; ye plugin nahi hai. Download .ts aur Copy code public raw2d imports wala runnable app code dete hain. Design dobara kholna ho to JSON bhi saath rakhein."
    }
  },
  "studio-shell": {
    "Open The Editor": {
      title: "Editor Kholein",
      body: "/studio par real editor kholein. Left rail objects create karta hai, center canvas select/transform karta hai, Inspector exact values edit karta hai, aur code dock public Raw2D TypeScript live dikhata hai."
    },
    "Create And Transform": {
      title: "Create Aur Transform Karein",
      body: "Rect, Circle, Line, Text2D ya Sprite create karein. Body drag movement ke liye hai; four connected corners resize ke liye hain. Text selection box me vertically centered rehta hai aur Left, Center, Right alignment support karta hai."
    },
    "Project Data Or App Code": {
      title: "Project Data Ya App Code",
      body: "Save/Open JSON editable .raw2d.json design data ke liye hain. Download .ts runnable public Raw2D app code ke liye hai. Generated code Studio internals import nahi karta."
    },
    "Architecture Boundary": {
      title: "Architecture Boundary",
      body: "Studio apps/studio me Raw2D packages compose karta hai. Core, Canvas, WebGL, interaction, sprite aur text packages editor UI import nahi karte, isliye engine modular rehta hai."
    },
    "Verified Workflow": {
      title: "Verified Workflow",
      body: "Strict TypeScript, Studio regression tests, generated-code compilation aur Chrome QA selection, move, resize, text alignment, live Properties, JSON persistence aur TypeScript export verify karte hain."
    }
  }
};

export function createStudioHinglishSection(topicId: string, section: DocSection): DocSection | undefined {
  const copy = studioSectionCopy[topicId]?.[section.title];
  return copy ? { ...section, title: copy.title, body: copy.body } : undefined;
}
