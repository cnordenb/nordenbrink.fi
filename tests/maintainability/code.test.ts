import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import ts from "typescript";

const codeFolders = ["server/", "src/", "tests/", "web/"];
const allowed = new Set([".ts", ".css", ".html", ".json", ".svg", ".png", ".ico", ".example"]);
const maxFunctionLines = 60;

function projectFiles(): string[] {
  const listed = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" });
  return listed.split("\n").filter((file) => codeFolders.some((folder) => file.startsWith(folder)));
}

function codeFiles(ending: string): string[] {
  return projectFiles().filter((file) => file.endsWith(ending));
}

function source(file: string): ts.SourceFile {
  return ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
}

function comments(file: ts.SourceFile): number[] {
  const text = file.getFullText();
  const found = new Set<number>();
  const visit = (node: ts.Node) => {
    for (const range of [...ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [],
      ...ts.getTrailingCommentRanges(text, node.getEnd()) ?? []]) found.add(range.pos);
    ts.forEachChild(node, visit);
  };
  visit(file);
  return [...found].map((position) => file.getLineAndCharacterOfPosition(position).line + 1);
}

function longFunctions(file: ts.SourceFile): string[] {
  const long: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isFunctionLike(node) && "body" in node && node.body) {
      const lines = node.getText(file).split("\n").filter((line) => line.trim() !== "").length;
      const line = file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1;
      if (lines > maxFunctionLines) long.push(`${file.fileName}:${line} has ${lines} lines`);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return long;
}

test("Test 97: the code is TypeScript, CSS and HTML only", () => {
  assert.deepEqual(projectFiles().filter((file) => !allowed.has(extname(file))), []);
});

test("Test 98: the code has no comments", () => {
  const marked = [
    ...codeFiles(".ts").flatMap((file) => comments(source(file)).map((line) => `${file}:${line}`)),
    ...codeFiles(".css").filter((file) => readFileSync(file, "utf8").includes("/*")),
    ...codeFiles(".html").filter((file) => readFileSync(file, "utf8").includes("<!--")),
  ];
  assert.deepEqual(marked, []);
});

test("Test 99: no function is longer than 60 lines of code", () => {
  assert.deepEqual(codeFiles(".ts").flatMap((file) => longFunctions(source(file))), []);
});
