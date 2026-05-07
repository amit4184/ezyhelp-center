# Documentation Translation

English files in `docs/ec-designer` are the source of truth.

Translated docs are generated into:

```text
i18n/{locale}/docusaurus-plugin-content-docs-ec-designer/current
```

## Setup

Create a local `.env` file:

```bash
OPENAI_API_KEY=sk-your-key-here
OPENAI_TRANSLATION_MODEL=gpt-5.4
TRANSLATION_SOURCE_DIR=docs/ec-designer
TRANSLATION_CACHE_DIR=.translation-cache
```

`.env` and `.translation-cache` are ignored by git.

## Commands

Preview what would be translated:

```bash
npm run translate -- --locale ja --dry-run
```

Translate all changed files:

```bash
npm run translate -- --locale ja
```

Translate one file:

```bash
npm run translate -- --locale ja --file docs/ec-designer/get-started/overview.md
```

Retranslate everything:

```bash
npm run translate -- --locale ja --force
```

Delete translated files whose English source no longer exists:

```bash
npm run translate -- --locale ja --delete-stale
```

## Behavior

- Uses file hashes to skip unchanged English source files.
- Preserves image paths, URLs, code blocks, inline code, imports, exports, and standalone JSX/HTML lines.
- Translates headings, paragraphs, lists, tables, admonition text, link labels, image alt text, and user-facing frontmatter values.
- Keeps shared screenshots from the English docs unless a translated file is manually edited to use localized screenshots.

Run `npm run build` after translation.
