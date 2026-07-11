#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const locale = "zh-Hant-HK";
const sourceLocale = "zh-Hans-CN";
const configDir = path.join(rootDir, "quality", "zh-hant-standard");
const updateLedger = process.argv.includes("--update-ledger");

const paths = {
  translations: path.join(rootDir, "lib", "translations.ts"),
  conversionMap: path.join(configDir, "conversion-map.json"),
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
const cjkExtensionRegex = /[\u{20000}-\u{2EBEF}]/u;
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

function toTraditionalText(text, conversionMap) {
  let converted = text;

  for (const { source, target } of conversionMap.phrases ?? []) {
    converted = converted.replaceAll(source, target);
  }

  const characters = conversionMap.characters ?? {};
  return [...converted].map((character) => characters[character] ?? character).join("");
}

function toZhHantStrings(sourceStrings, conversionMap) {
  return sourceStrings.map((item) => ({
    file: item.file,
    key: item.key.replace(/^zh\./, "zhHant."),
    sourceKey: item.key,
    line: item.line,
    column: item.column,
    sourceText: item.text,
    text: toTraditionalText(item.text, conversionMap)
  }));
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

  return [...tokens].sort((a, b) => a.localeCompare(b, locale));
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
        sourceKey: item.sourceKey,
        line: item.line,
        sourceText: item.sourceText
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

function classifyTerm(term, glossaryByTerm) {
  const glossaryEntry = glossaryByTerm.get(term);

  if (glossaryEntry) {
    return glossaryEntry.category ?? "approved-glossary";
  }

  if (term.length === 1) {
    return "function-or-single-character";
  }

  return "approved-ledger";
}

function buildLedger(occurrencesByTerm, existingLedger, glossaryByTerm) {
  const existingByTerm = new Map((existingLedger.terms ?? []).map((entry) => [entry.term, entry]));
  const terms = [];

  for (const [term, occurrences] of [...occurrencesByTerm.entries()].sort((a, b) => a[0].localeCompare(b[0], locale))) {
    const existing = existingByTerm.get(term) ?? {};
    const glossaryEntry = glossaryByTerm.get(term);
    const sourceSamples = [
      ...new Set(
        occurrences
          .map((occurrence) => occurrence.sourceText)
          .filter(Boolean)
          .slice(0, 3)
      )
    ];

    terms.push({
      term,
      status: existing.status ?? "approved",
      category: existing.category ?? classifyTerm(term, glossaryByTerm),
      basis:
        existing.basis ??
        glossaryEntry?.basis ??
        "Current reviewed zh-Hant-HK website output generated from zh-Hans-CN source copy and tracked by Intl.Segmenter tokenization.",
      suggestedReplacement: existing.suggestedReplacement ?? null,
      sourceSamples: existing.sourceSamples ?? sourceSamples,
      occurrences
    });
  }

  return {
    locale,
    sourceLocale,
    description:
      existingLedger.description ??
      "Generated ledger of every currently approved Hong Kong Traditional Chinese word or approved multi-word term found in actual zhHant website output.",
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
          severity: replacement.severity ?? "error",
          file: item.file,
          key: item.key,
          sourceKey: item.sourceKey,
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

function simplifiedResidueIssues(strings, characterMap, allowedCharacters) {
  const issues = [];

  for (const item of strings) {
    const seen = new Set();

    for (const character of item.text) {
      const replacement = characterMap[character];
      if (!replacement || replacement === character || allowedCharacters.has(character) || seen.has(character)) {
        continue;
      }

      seen.add(character);
      issues.push({
        type: "simplified-residue",
        severity: "error",
        file: item.file,
        key: item.key,
        sourceKey: item.sourceKey,
        line: item.line,
        original: character,
        suggestion: replacement,
        basis: "Use the approved zh-Hant-HK conversion map or add an explicit exception if this character is intentional."
      });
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
        sourceKey: item.sourceKey,
        line: item.line,
        original: item.text,
        suggestion: "Use Chinese punctuation such as ，、。：！？ or …… in Hong Kong Traditional Chinese UI copy.",
        basis: "PedaNova zh-Hant-HK punctuation policy for Chinese visible copy."
      });
    }

    if (halfwidthSlashNearHanRegex.test(item.text)) {
      issues.push({
        type: "punctuation",
        severity: "error",
        file: item.file,
        key: item.key,
        sourceKey: item.sourceKey,
        line: item.line,
        original: item.text,
        suggestion: "Avoid halfwidth slash near Chinese text; use Chinese punctuation or rewrite the label.",
        basis: "PedaNova zh-Hant-HK punctuation policy for Chinese visible copy."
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
          sourceKey: item.sourceKey,
          line: item.line,
          original: match,
          suggestion:
            "Add to quality/zh-hant-standard/exceptions.json if this English, brand, acronym, address, or person-name token is intentional.",
          basis: "PedaNova zh-Hant-HK exception policy"
        });
      }
    }
  }

  return issues;
}

function hkscsIssues(strings, allowedCharacters) {
  const issues = [];

  for (const item of strings) {
    const seen = new Set();

    for (const character of item.text) {
      if (!cjkExtensionRegex.test(character) || allowedCharacters.has(character) || seen.has(character)) {
        continue;
      }

      seen.add(character);
      issues.push({
        type: "hkscs-exception",
        severity: "error",
        file: item.file,
        key: item.key,
        sourceKey: item.sourceKey,
        line: item.line,
        original: character,
        suggestion: "Add to allowedHkscsCharacters only if this HKSCS or extension character is intentional.",
        basis: "HKSCS-2016 is tracked as an exception set, not treated as a blanket glyph standard."
      });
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
        sourceKey: firstOccurrence.sourceKey,
        line: firstOccurrence.line,
        original: term,
        suggestion:
          "Review the term and add it to quality/zh-hant-standard/word-ledger.json with status, basis, source key, and occurrences.",
        basis: "PedaNova word-ledger coverage requirement"
      });
    }
  }

  return issues;
}

function renderReport({ strings, occurrencesByTerm, issues }) {
  const lines = [
    "# PedaNova zh-Hant-HK Audit Report",
    "",
    `Locale: \`${locale}\``,
    `Source locale: \`${sourceLocale}\``,
    `Actual zhHant strings scanned: ${strings.length}`,
    `Tracked Chinese words/terms: ${occurrencesByTerm.size}`,
    `Issues: ${issues.length}`,
    ""
  ];

  if (issues.length === 0) {
    lines.push("## Result", "", "Passed. No untracked, Simplified-residue, non-HK, or unexplained zh-Hant-HK terms were found.", "");
    return `${lines.join("\n")}\n`;
  }

  lines.push("## Issues", "");
  lines.push("| Type | File | zhHant key | Source key | Source line | Original | Suggested action | Basis |");
  lines.push("| --- | --- | --- | --- | ---: | --- | --- | --- |");

  for (const issue of issues) {
    lines.push(
      `| ${escapeMarkdown(issue.type)} | ${escapeMarkdown(issue.file)} | ${escapeMarkdown(issue.key)} | ${escapeMarkdown(
        issue.sourceKey
      )} | ${issue.line} | ${escapeMarkdown(issue.original)} | ${escapeMarkdown(issue.suggestion)} | ${escapeMarkdown(issue.basis)} |`
    );
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

function escapeMarkdown(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", "<br>");
}

async function main() {
  const [conversionMap, glossary, replacementsConfig, exceptionsConfig, ledger] = await Promise.all([
    readJson(paths.conversionMap),
    readJson(paths.glossary),
    readJson(paths.replacements),
    readJson(paths.exceptions),
    readJson(paths.ledger)
  ]);

  const glossaryByTerm = new Map((glossary.approvedTerms ?? []).map((entry) => [entry.term, entry]).filter(([term]) => Boolean(term)));
  const glossaryTerms = new Set(glossaryByTerm.keys());
  const replacementRules = replacementsConfig.replacements ?? [];
  const allowedTerms = new Set(exceptionsConfig.allowedTerms ?? []);
  const allowedHkscsCharacters = new Set(exceptionsConfig.allowedHkscsCharacters ?? []);
  const sourceStrings = (await extractChineseStrings(paths.translations)).filter((item) => item.key.startsWith("zh."));
  const strings = toZhHantStrings(sourceStrings, conversionMap);
  const occurrencesByTerm = collectOccurrences(strings, glossaryTerms);

  let activeLedger = ledger;
  if (updateLedger) {
    activeLedger = buildLedger(occurrencesByTerm, ledger, glossaryByTerm);
    await writeJson(paths.ledger, activeLedger);
  }

  const ledgerTerms = new Set((activeLedger.terms ?? []).filter((entry) => entry.status !== "rejected").map((entry) => entry.term));
  const issues = [
    ...replacementIssues(strings, replacementRules),
    ...simplifiedResidueIssues(strings, conversionMap.characters ?? {}, allowedHkscsCharacters),
    ...punctuationIssues(strings),
    ...latinExceptionIssues(strings, allowedTerms),
    ...hkscsIssues(strings, allowedHkscsCharacters),
    ...ledgerIssues(occurrencesByTerm, ledgerTerms)
  ].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.type.localeCompare(b.type));

  await fs.writeFile(paths.report, renderReport({ strings, occurrencesByTerm, issues }), "utf8");

  if (issues.length > 0) {
    console.error(`zh-Hant-HK audit failed with ${issues.length} issue(s). See ${relativePath(paths.report)}.`);
    process.exitCode = 1;
    return;
  }

  console.log(`zh-Hant-HK audit passed. ${strings.length} strings and ${occurrencesByTerm.size} words/terms checked.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
