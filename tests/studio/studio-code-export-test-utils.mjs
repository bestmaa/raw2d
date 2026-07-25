import { readFileSync } from "node:fs";
import ts from "typescript";

const valueModuleUrl = createModuleUrl(
  transpile(readFileSync("apps/studio/src/StudioCodeExportValue.ts", "utf8"))
);

export async function importStudioCodeExporter(sourcePath) {
  const source = readFileSync(sourcePath, "utf8");
  const output = transpile(source).replace(
    'from "./StudioCodeExportValue";',
    `from "${valueModuleUrl}";`
  );

  return import(createModuleUrl(output));
}

function transpile(source) {
  return ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2023
    }
  }).outputText;
}

function createModuleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
}
