#!/usr/bin/env node
/**
 * Zero-dependency bundler that compiles modular src/ ES modules and styles/cad.css
 * into a single self-contained pump-housing-cad.html file.
 *
 * Works identically on GitHub Pages (HTTPS) and when opened directly from disk (file://).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const TEMPLATE_PATH = path.join(ROOT, 'src', 'template.html');
const CSS_PATH = path.join(ROOT, 'styles', 'cad.css');
const ENTRY_PATH = path.join(ROOT, 'src', 'main.js');
const OUTPUT_PATH = path.join(ROOT, 'pump-housing-cad.html');

const IMPORT_RE = /^import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"];?\s*$/gm;

const visited = new Set();
const visiting = new Set();
const orderedModules = [];
const externalImports = new Map(); // specifier -> Set of full import clauses

function walkModule(filePath) {
  const abs = path.resolve(filePath);
  if (visited.has(abs)) return;
  if (visiting.has(abs)) {
    throw new Error(`Circular dependency detected involving: ${path.relative(ROOT, abs)}`);
  }
  visiting.add(abs);

  const raw = fs.readFileSync(abs, 'utf8');
  const localDeps = [];

  const stripped = raw.replace(IMPORT_RE, (full, clause, spec) => {
    if (spec.startsWith('.')) {
      const depPath = path.resolve(path.dirname(abs), spec);
      localDeps.push(depPath);
      return '';
    }
    const normalized = `import ${clause.trim()} from '${spec}';`;
    if (!externalImports.has(spec)) externalImports.set(spec, new Set());
    externalImports.get(spec).add(normalized);
    return '';
  });

  for (const dep of localDeps) {
    walkModule(dep);
  }

  visiting.delete(abs);
  visited.add(abs);

  const cleaned = stripped
    .replace(/^export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, '')
    .trim();

  orderedModules.push({
    rel: path.relative(ROOT, abs).replace(/\\/g, '/'),
    code: cleaned
  });
}

function build() {
  walkModule(ENTRY_PATH);

  const extLines = [];
  for (const set of externalImports.values()) {
    for (const line of set) extLines.push(line);
  }

  const bundleBody = [
    ...extLines,
    '',
    ...orderedModules.map((m) => `// --- Module: ${m.rel} ---\n${m.code}`)
  ]
    .join('\n\n')
    .replace(/<\/script>/gi, '<\\/script>');

  const css = fs.readFileSync(CSS_PATH, 'utf8').trim();
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

  const cssTag = '<link rel="stylesheet" href="./styles/cad.css" />';
  const scriptTag = '<script type="module" src="./src/main.js"></script>';

  if (!template.includes(cssTag)) {
    throw new Error(`Expected stylesheet tag not found in src/template.html: ${cssTag}`);
  }
  if (!template.includes(scriptTag)) {
    throw new Error(`Expected module script tag not found in src/template.html: ${scriptTag}`);
  }

  const html = template
    .replace(cssTag, `<style>\n${css}\n  </style>`)
    .replace(scriptTag, `<script type="module">\n${bundleBody}\n  </script>`);

  fs.writeFileSync(OUTPUT_PATH, html, 'utf8');

  const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
  console.log(`Built pump-housing-cad.html (${kb} KB) from ${orderedModules.length} modules + styles/cad.css`);
}

build();
