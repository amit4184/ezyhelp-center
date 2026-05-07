#!/usr/bin/env node

import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const DEFAULT_SOURCE_DIR = 'docs/ec-designer';
const DEFAULT_CACHE_DIR = '.translation-cache';
const DOCS_PLUGIN_ID = 'docusaurus-plugin-content-docs-ec-designer';
const DEFAULT_MODEL = 'gpt-5.4';
const SUPPORTED_EXTENSIONS = new Set(['.md', '.mdx']);

const localeNames = {
  ja: 'Japanese',
};

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const env = await loadEnv('.env');

  const locale = args.locale;
  if (!locale) {
    throw new Error('Missing required --locale argument. Example: npm run translate -- --locale ja');
  }

  const sourceDir = normalizePath(
    args.sourceDir || env.TRANSLATION_SOURCE_DIR || DEFAULT_SOURCE_DIR,
  );
  const cacheDir = normalizePath(
    args.cacheDir || env.TRANSLATION_CACHE_DIR || DEFAULT_CACHE_DIR,
  );
  const model = args.model || env.OPENAI_TRANSLATION_MODEL || DEFAULT_MODEL;
  const targetDir = normalizePath(
    args.targetDir ||
      path.join('i18n', locale, DOCS_PLUGIN_ID, 'current'),
  );
  const cachePath = path.join(cacheDir, `${locale}.json`);

  const sourceFiles = args.file
    ? [normalizePath(args.file)]
    : await listMarkdownFiles(sourceDir);

  for (const file of sourceFiles) {
    if (!file.startsWith(`${sourceDir}/`) && file !== sourceDir) {
      throw new Error(`File must be inside ${sourceDir}: ${file}`);
    }
  }

  const cache = await readJson(cachePath, {version: 1, files: {}});
  const planned = [];

  for (const sourcePath of sourceFiles) {
    const source = await fs.readFile(sourcePath, 'utf8');
    const sourceHash = sha256(source);
    const relativePath = path.relative(sourceDir, sourcePath);
    const targetPath = normalizePath(path.join(targetDir, relativePath));
    const cacheEntry = cache.files[sourcePath];
    const changed =
      args.force ||
      !cacheEntry ||
      cacheEntry.sourceHash !== sourceHash ||
      cacheEntry.targetPath !== targetPath ||
      cacheEntry.model !== model;

    planned.push({
      changed,
      relativePath,
      source,
      sourceHash,
      sourcePath,
      targetPath,
    });
  }

  const staleTargets = await findStaleTargets({
    cache,
    sourceDir,
    sourceFiles,
    targetDir,
  });

  if (args.dryRun) {
    printPlan(planned, staleTargets, args.deleteStale);
    return;
  }

  const apiKey = env.OPENAI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY. Add it to .env or export it in your shell.');
  }

  await fs.mkdir(cacheDir, {recursive: true});

  for (const item of planned) {
    if (!item.changed) {
      console.log(`skip ${item.relativePath}`);
      continue;
    }

    console.log(`translate ${item.relativePath}`);
    const translated = await translateMarkdown({
      apiKey,
      content: item.source,
      locale,
      model,
      sourcePath: item.sourcePath,
    });

    await fs.mkdir(path.dirname(item.targetPath), {recursive: true});
    await fs.writeFile(item.targetPath, translated, 'utf8');

    cache.files[item.sourcePath] = {
      locale,
      model,
      sourceHash: item.sourceHash,
      sourcePath: item.sourcePath,
      targetPath: item.targetPath,
      translatedAt: new Date().toISOString(),
    };
  }

  if (args.deleteStale) {
    for (const targetPath of staleTargets) {
      if (existsSync(targetPath)) {
        console.log(`delete stale ${targetPath}`);
        await fs.rm(targetPath, {force: true});
      }
      for (const [sourcePath, entry] of Object.entries(cache.files)) {
        if (entry.targetPath === targetPath) {
          delete cache.files[sourcePath];
        }
      }
    }
  } else if (staleTargets.length > 0) {
    console.log(`found ${staleTargets.length} stale translated file(s); rerun with --delete-stale to remove`);
  }

  await writeJson(cachePath, cache);
}

function parseArgs(argv) {
  const args = {
    cacheDir: null,
    deleteStale: false,
    dryRun: false,
    file: null,
    force: false,
    locale: null,
    model: null,
    sourceDir: null,
    targetDir: null,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--delete-stale') args.deleteStale = true;
    else if (arg === '--dry-run') args.dryRun = true;
    else if (arg === '--force') args.force = true;
    else if (arg === '--cache-dir') args.cacheDir = argv[++index];
    else if (arg === '--file') args.file = argv[++index];
    else if (arg === '--locale') args.locale = argv[++index];
    else if (arg === '--model') args.model = argv[++index];
    else if (arg === '--source-dir') args.sourceDir = argv[++index];
    else if (arg === '--target-dir') args.targetDir = argv[++index];
    else throw new Error(`Unknown argument: ${arg}`);
  }

  return args;
}

async function translateMarkdown({apiKey, content, locale, model, sourcePath}) {
  const {protectedContent, placeholders} = protectMarkdown(content);
  const targetLanguage = localeNames[locale] || locale;

  const systemPrompt = [
    `You translate Docusaurus Markdown/MDX documentation from English to ${targetLanguage}.`,
    'Return only the translated document.',
    'Preserve Markdown/MDX structure exactly.',
    'Preserve frontmatter keys. Translate user-facing frontmatter values such as title and sidebar_label.',
    'Do not translate placeholder tokens like __EZYTRANSLATE_BLOCK_0__.',
    'Do not translate file paths, URLs, route slugs, anchors, IDs, code, placeholders, SKUs, product IDs, or HTML/JSX component names.',
    'Preserve image paths and link destinations exactly.',
    'Translate headings, paragraphs, lists, tables, admonition text, link labels, image alt text, and user-facing UI instructions.',
    'Use natural, professional help-center language.',
    'Keep these product names unchanged: Ezycreate, EzyAdmin, Photobook Designer, Print Designer, Calendar Designer, Custom Product Designer, Shopify, WordPress, WooCommerce.',
  ].join('\n');

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      input: [
        {role: 'system', content: systemPrompt},
        {
          role: 'user',
          content: `Translate this file: ${sourcePath}\n\n${protectedContent}`,
        },
      ],
      max_output_tokens: 20000,
      model,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenAI API request failed (${response.status}): ${text}`);
  }

  const data = await response.json();
  const translated = extractResponseText(data);
  if (!translated) {
    throw new Error('OpenAI API response did not contain translated text.');
  }

  return restorePlaceholders(translated.trim(), placeholders);
}

function protectMarkdown(content) {
  const placeholders = new Map();
  let index = 0;

  const protect = (value) => {
    const token = `__EZYTRANSLATE_BLOCK_${index}__`;
    index += 1;
    placeholders.set(token, value);
    return token;
  };

  let output = content;

  output = output.replace(/```[\s\S]*?```/g, protect);
  output = output.replace(/~~~[\s\S]*?~~~/g, protect);
  output = output.replace(/^(import|export)\s.+$/gm, protect);
  output = output.replace(/^<[^>\n]+>$/gm, protect);
  output = output.replace(/`[^`\n]+`/g, protect);
  output = output.replace(/(\]\()([^)\s]+)(\))/g, (_match, open, url, close) => {
    return `${open}${protect(url)}${close}`;
  });
  output = output.replace(/https?:\/\/[^\s)]+/g, protect);

  return {protectedContent: output, placeholders};
}

function restorePlaceholders(content, placeholders) {
  let output = content;
  for (const [token, value] of placeholders.entries()) {
    output = output.split(token).join(value);
  }
  return output;
}

function extractResponseText(data) {
  if (typeof data.output_text === 'string') return data.output_text;

  const parts = [];
  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (content.type === 'output_text' && typeof content.text === 'string') {
        parts.push(content.text);
      }
    }
  }
  return parts.join('\n');
}

async function listMarkdownFiles(dir) {
  const files = [];

  async function walk(currentDir) {
    const entries = await fs.readdir(currentDir, {withFileTypes: true});
    for (const entry of entries) {
      const entryPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await walk(entryPath);
      } else if (SUPPORTED_EXTENSIONS.has(path.extname(entry.name))) {
        files.push(normalizePath(entryPath));
      }
    }
  }

  await walk(dir);
  return files.sort();
}

async function findStaleTargets({cache, sourceDir, sourceFiles, targetDir}) {
  const sourceSet = new Set(sourceFiles);
  const stale = new Set();

  for (const [sourcePath, entry] of Object.entries(cache.files || {})) {
    if (sourcePath.startsWith(`${sourceDir}/`) && !sourceSet.has(sourcePath)) {
      stale.add(entry.targetPath);
    }
  }

  if (!existsSync(targetDir)) return [...stale].sort();

  const translatedFiles = await listMarkdownFiles(targetDir);
  for (const targetPath of translatedFiles) {
    const relativePath = path.relative(targetDir, targetPath);
    const sourcePath = normalizePath(path.join(sourceDir, relativePath));
    if (!existsSync(sourcePath)) stale.add(targetPath);
  }

  return [...stale].sort();
}

function printPlan(planned, staleTargets, deleteStale) {
  for (const item of planned) {
    const action = item.changed ? 'translate' : 'skip';
    console.log(`${action} ${item.relativePath}`);
  }

  for (const targetPath of staleTargets) {
    console.log(`${deleteStale ? 'delete stale' : 'stale'} ${targetPath}`);
  }
}

async function loadEnv(envPath) {
  const env = {};
  if (!existsSync(envPath)) return env;

  const content = await fs.readFile(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    env[key] = rawValue.replace(/^['"]|['"]$/g, '');
  }
  return env;
}

async function readJson(filePath, fallback) {
  if (!existsSync(filePath)) return fallback;
  const content = await fs.readFile(filePath, 'utf8');
  return JSON.parse(content);
}

async function writeJson(filePath, value) {
  await fs.mkdir(path.dirname(filePath), {recursive: true});
  await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function normalizePath(value) {
  return value.split(path.sep).join('/');
}
