#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const locale = "zh-Hans-CN";
const configDir = path.join(rootDir, "quality", "zh-standard");
const sourceRoots = ["lib", "app", "components"];
const updateLedger = process.argv.includes("--update-ledger");

const paths = {
  glossary: path.join(configDir, "glossary.json"),
  replacements: path.join(configDir, "replacements.json"),
  exceptions: path.join(configDir, "exceptions.json"),
  ledger: path.join(configDir, "word-ledger.json"),
  report: path.join(configDir, "report.md")
};

const hanRegex = /\p{Script=Han}/u;
const latinTokenRegex = /\b[0-9A-Za-z][0-9A-Za-z]*\b/g;
const numberTokenRegex = /^\d+$/;
const halfwidthPunctuationNearHanRegex = /(?:\p{Script=Han}[,;:!?]|\p{Script=Han}\.{3}|[,;:!?]\p{Script=Han}|\.{3})/u;
const halfwidthSlashNearHanRegex = /(?:\p{Script=Han}\s*\/|\/\s*\p{Script=Han})/u;
const allowedExtensions = new Set([".ts", ".tsx"]);
const skippedDirs = new Set([".next", "node_modules", "out", "output", ".playwright-cli"]);

const segmenter = new Intl.Segmenter(locale, { granularity: "word" });

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

async function writeJson(filePath, data) {
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function relativePath(filePath) {
  return path.relative(rootDir, filePath).split(path.sep).join("/");
}

function containsHan(text) {
  return hanRegex.test(text);
}

function isIgnoredDirectory(name) {
  return skippedDirs.has(name);
}

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".") && entry.name !== ".") {
      continue;
    }

    const entryPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!isIgnoredDirectory(entry.name)) {
        files.push(...(await walkFiles(entryPath)));
      }
      continue;
    }

    if (allowedExtensions.has(path.extname(entry.name))) {
      files.push(entryPath);
    }
  }

  return files;
}

async function findSourceFiles() {
  const files = [];

  for (const sourceRoot of sourceRoots) {
    const absoluteRoot = path.join(rootDir, sourceRoot);
    try {
      files.push(...(await walkFiles(absoluteRoot)));
    } catch (error) {
      if (error?.code !== "ENOENT") {
        throw error;
      }
    }
  }

  return files.sort((a, b) => relativePath(a).localeCompare(relativePath(b)));
}

function propertyNameText(name) {
  if (!name) {
    return undefined;
  }

  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) {
    return name.text;
  }

  return name.getText();
}

function keyPathForNode(node, sourceFile) {
  const parts = [];
  let current = node;

  while (current.parent) {
    const parent = current.parent;

    if (ts.isPropertyAssignment(parent) && parent.initializer === current) {
      const propertyName = propertyNameText(parent.name);
      if (propertyName) {
        parts.push(propertyName);
      }
    }

    if (ts.isArrayLiteralExpression(parent)) {
      const index = parent.elements.findIndex((element) => element === current);
      if (index >= 0) {
        parts.push(`[${index}]`);
      }
    }

    if (ts.isVariableDeclaration(parent) && parent.initializer === current && ts.isIdentifier(parent.name)) {
      parts.push(parent.name.text);
    }

    current = parent;
  }

  if (parts.length > 0) {
    return parts.reverse().join(".").replaceAll(".[", "[");
  }

  const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
  return `inline:${line + 1}`;
}

function extractStringText(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }

  if (node.kind === ts.SyntaxKind.JsxText) {
    return node.getText().replace(/\s+/g, " ").trim();
  }

  return undefined;
}

async function extractChineseStrings(filePath) {
  const sourceText = await fs.readFile(filePath, "utf8");
  const scriptKind = path.extname(filePath) === ".tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true, scriptKind);
  const strings = [];

  function visit(node) {
    const text = extractStringText(node);

    if (text && containsHan(text)) {
      const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
      strings.push({
        file: relativePath(filePath),
        key: keyPathForNode(node, sourceFile),
        line: line + 1,
        column: character + 1,
        text
      });
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return strings;
}

function shouldAuditString(item) {
  if (item.file === "lib/translations.ts") {
    return item.key.startsWith("zh.");
  }

  if (item.file === "components/LanguageToggle.tsx") {
    return false;
  }

  return true;
}

function tokenize(text, glossaryTerms) {
  const tokens = new Set();

  for (const part of segmenter.segment(text)) {
    const segment = part.segment.trim();
    if (segment && containsHan(segment)) {
      tokens.add(segment);
    }
  }

  for (const term of glossaryTerms) {
    if (text.includes(term)) {
      tokens.add(term);
    }
  }

  return [...tokens].sort((a, b) => a.localeCompare(b, "zh-Hans-CN"));
}

function collectOccurrences(strings, glossaryTerms) {
  const occurrencesByTerm = new Map();

  for (const item of strings) {
    for (const term of tokenize(item.text, glossaryTerms)) {
      if (!occurrencesByTerm.has(term)) {
        occurrencesByTerm.set(term, []);
      }

      occurrencesByTerm.get(term).push({
        file: item.file,
        key: item.key,
        line: item.line
      });
    }
  }

  for (const occurrences of occurrencesByTerm.values()) {
    occurrences.sort((a, b) => {
      const fileSort = a.file.localeCompare(b.file);
      if (fileSort !== 0) {
        return fileSort;
      }
      return a.line - b.line || a.key.localeCompare(b.key);
    });
  }

  return occurrencesByTerm;
}

function classifyTerm(term, glossaryTerms) {
  if (glossaryTerms.has(term)) {
    return "approved-glossary";
  }

  if (term.length === 1) {
    return "function-or-single-character";
  }

  return "approved-ledger";
}

function buildLedger(occurrencesByTerm, existingLedger, glossaryTerms) {
  const existingByTerm = new Map((existingLedger.terms ?? []).map((entry) => [entry.term, entry]));
  const terms = [];

  for (const [term, occurrences] of [...occurrencesByTerm.entries()].sort((a, b) => a[0].localeCompare(b[0], "zh-Hans-CN"))) {
    const existing = existingByTerm.get(term) ?? {};
    terms.push({
      term,
      status: existing.status ?? "approved",
      category: existing.category ?? classifyTerm(term, glossaryTerms),
      basis:
        existing.basis ??
        (glossaryTerms.has(term)
          ? "Approved PedaNova glossary term for zh-Hans-CN education, edtech, or business copy."
          : "Current reviewed zh-Hans-CN website copy; tracked by Intl.Segmenter tokenization."),
      suggestedReplacement: existing.suggestedReplacement ?? null,
      occurrences
    });
  }

  return {
    locale,
    description:
      existingLedger.description ??
      "Generated ledger of every currently approved Simplified Chinese word or approved multi-word term found in website copy.",
    terms
  };
}

function replacementIssues(strings, replacements) {
  const issues = [];

  for (const item of strings) {
    for (const replacement of replacements) {
      if (item.text.includes(replacement.source)) {
        issues.push({
          type: "replacement",
          severity: "error",
          file: item.file,
          key: item.key,
          line: item.line,
          original: replacement.source,
          suggestion: replacement.replacement,
          basis: replacement.basis
        });
      }
    }
  }

  return issues;
}

function punctuationIssues(strings) {
  const issues = [];

  for (const item of strings) {
    if (halfwidthPunctuationNearHanRegex.test(item.text)) {
      issues.push({
        type: "punctuation",
        severity: "error",
        file: item.file,
        key: item.key,
        line: item.line,
        original: item.text,
        suggestion: "Use Chinese punctuation such as ，、。：！？ or …… in Chinese UI copy.",
        basis: "GB/T 15834-2011 标点符号用法"
      });
    }

    if (halfwidthSlashNearHanRegex.test(item.text)) {
      issues.push({
        type: "punctuation",
        severity: "error",
        file: item.file,
        key: item.key,
        line: item.line,
        original: item.text,
        suggestion: "Avoid halfwidth slash near Chinese text; use Chinese punctuation or rewrite the label.",
        basis: "GB/T 15834-2011 标点符号用法"
      });
    }
  }

  return issues;
}

function latinExceptionIssues(strings, allowedTerms) {
  const issues = [];

  for (const item of strings) {
    const matches = item.text.match(latinTokenRegex) ?? [];
    for (const match of matches) {
      if (numberTokenRegex.test(match)) {
        continue;
      }

      if (!allowedTerms.has(match)) {
        issues.push({
          type: "latin-exception",
          severity: "error",
          file: item.file,
          key: item.key,
          line: item.line,
          original: match,
          suggestion: "Add to quality/zh-standard/exceptions.json if this English, brand, acronym, or person-name token is intentional.",
          basis: "PedaNova zh-Hans-CN exception policy"
        });
      }
    }
  }

  return issues;
}

function ledgerIssues(occurrencesByTerm, ledgerTerms) {
  const issues = [];

  for (const [term, occurrences] of occurrencesByTerm.entries()) {
    if (!ledgerTerms.has(term)) {
      const firstOccurrence = occurrences[0];
      issues.push({
        type: "ledger",
        severity: "error",
        file: firstOccurrence.file,
        key: firstOccurrence.key,
        line: firstOccurrence.line,
        original: term,
        suggestion: "Review the term and add it to quality/zh-standard/word-ledger.json with source, status, basis, and occurrences.",
        basis: "PedaNova word-ledger coverage requirement"
      });
    }
  }

  return issues;
}

function renderReport({ strings, occurrencesByTerm, issues }) {
  const lines = [
    "# PedaNova zh-Hans-CN Audit Report",
    "",
    `Locale: \`${locale}\``,
    `Chinese strings scanned: ${strings.length}`,
    `Tracked Chinese words/terms: ${occurrencesByTerm.size}`,
    `Issues: ${issues.length}`,
    ""
  ];

  if (issues.length === 0) {
    lines.push("## Result", "", "Passed. No untracked, nonstandard, or unexplained zh-Hans-CN terms were found.", "");
    return `${lines.join("\n")}\n`;
  }

  lines.push("## Issues", "");
  lines.push("| Type | File | Key | Line | Original | Suggested action | Basis |");
  lines.push("| --- | --- | --- | ---: | --- | --- | --- |");

  for (const issue of issues) {
    lines.push(
      `| ${escapeMarkdown(issue.type)} | ${escapeMarkdown(issue.file)} | ${escapeMarkdown(issue.key)} | ${issue.line} | ${escapeMarkdown(
        issue.original
      )} | ${escapeMarkdown(issue.suggestion)} | ${escapeMarkdown(issue.basis)} |`
    );
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

function escapeMarkdown(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", "<br>");
}

async function main() {
  const [glossary, replacementsConfig, exceptionsConfig, ledger] = await Promise.all([
    readJson(paths.glossary),
    readJson(paths.replacements),
    readJson(paths.exceptions),
    readJson(paths.ledger)
  ]);

  const glossaryTerms = new Set((glossary.approvedTerms ?? []).map((entry) => entry.term).filter(Boolean));
  const replacementRules = replacementsConfig.replacements ?? [];
  const allowedTerms = new Set(exceptionsConfig.allowedTerms ?? []);
  const sourceFiles = await findSourceFiles();
  const strings = (await Promise.all(sourceFiles.map(extractChineseStrings))).flat().filter(shouldAuditString);
  const occurrencesByTerm = collectOccurrences(strings, glossaryTerms);

  let activeLedger = ledger;
  if (updateLedger) {
    activeLedger = buildLedger(occurrencesByTerm, ledger, glossaryTerms);
    await writeJson(paths.ledger, activeLedger);
  }

  const ledgerTerms = new Set((activeLedger.terms ?? []).filter((entry) => entry.status !== "rejected").map((entry) => entry.term));
  const issues = [
    ...replacementIssues(strings, replacementRules),
    ...punctuationIssues(strings),
    ...latinExceptionIssues(strings, allowedTerms),
    ...ledgerIssues(occurrencesByTerm, ledgerTerms)
  ].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.type.localeCompare(b.type));

  await fs.writeFile(paths.report, renderReport({ strings, occurrencesByTerm, issues }), "utf8");

  if (issues.length > 0) {
    console.error(`zh-Hans-CN audit failed with ${issues.length} issue(s). See ${relativePath(paths.report)}.`);
    process.exitCode = 1;
    return;
  }

  console.log(`zh-Hans-CN audit passed. ${strings.length} strings and ${occurrencesByTerm.size} words/terms checked.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
