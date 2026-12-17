import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import ts from 'typescript';

const repo = path.resolve('.component-lab-cache/animate-ui-source');
const catalogPath = path.resolve('component-research/animate-ui/catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

function unwrap(node) {
  while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
  return node;
}

function keyOf(name) {
  if (!name) return null;
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) return name.text;
  return name.getText();
}

function entries(node) {
  node = unwrap(node);
  if (!node || !ts.isObjectLiteralExpression(node)) return [];
  return node.properties
    .filter(ts.isPropertyAssignment)
    .map((property) => [keyOf(property.name), property.initializer]);
}

function propertyValue(node, key) {
  return entries(node).find(([name]) => name === key)?.[1];
}

function sourceValue(node, file) {
  return node ? node.getText(file).replace(/\s+/g, ' ').trim() : undefined;
}

function motionParts(declaration, file) {
  const animationNode = declaration?.initializer;
  const result = [];
  for (const [variant, variantNode] of entries(animationNode)) {
    for (const [part, partNode] of entries(variantNode)) {
      const initial = propertyValue(partNode, 'initial');
      const animate = propertyValue(partNode, 'animate');
      const transition = propertyValue(animate, 'transition');
      result.push({
        variant,
        part,
        initial: sourceValue(initial, file),
        animate: sourceValue(animate, file),
        transition: sourceValue(transition, file),
      });
    }
  }
  return result;
}

function glyphCounts(file) {
  const counts = { path: 0, group: 0, circle: 0, line: 0, rect: 0, polyline: 0, polygon: 0, ellipse: 0 };
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText(file);
      if (Object.hasOwn(counts, tag)) counts[tag]++;
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  return counts;
}

const iconRecords = catalog.records.filter((record) => ['icons', 'hugeicons'].includes(record.family));
let missing = 0;
for (const record of iconRecords) {
  const relative = `${record.registryPath}/index.tsx`;
  const full = path.join(repo, relative);
  if (!fs.existsSync(full)) {
    record.sourceIndexStatus = 'source-file-missing';
    missing++;
    continue;
  }
  const text = fs.readFileSync(full, 'utf8');
  const file = ts.createSourceFile(full, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const animations = file.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find((declaration) => declaration.name.getText(file) === 'animations');
  const parts = motionParts(animations, file);
  const sourceHash = crypto.createHash('sha256').update(text).digest('hex');
  const variants = [...new Set(parts.map((part) => part.variant))];
  const animatedParts = [...new Set(parts.filter((part) => part.animate).map((part) => `${part.variant}.${part.part}`))];
  const keyframeProperties = [...new Set(parts.flatMap((part) => {
    if (!part.animate) return [];
    const node = propertyValue(propertyValue(animations?.initializer, part.variant), part.part);
    const value = propertyValue(node, 'animate');
    return entries(value).map(([name]) => name).filter((name) => name !== 'transition');
  }))];
  record.sourceIndexStatus = 'ast-source-indexed';
  record.sourceSignals = {
    path: relative,
    sha256: sourceHash,
    animationVariants: variants,
    animatedParts,
    keyframeProperties,
    motion: parts,
    svgGeometryCounts: glyphCounts(file),
  };
}

catalog.counts.iconSourceIndexed = iconRecords.length - missing;
catalog.counts.iconSourceMissing = missing;
catalog.iconSourceIndexMethod = 'TypeScript AST read of each pinned React registry TSX file; captures authored animation names, animated SVG parts, initial/animate targets, transition timing, primitive SVG geometry counts and content hashes. It is an index into source, not a substitute for per-icon visual/motion judgment.';
fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({ icons: iconRecords.length, indexed: iconRecords.length - missing, missing }, null, 2));
