import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Only keys are part of the compatibility contract. Edits to wording, study
// order, topic groupings and additional deck memberships are independent.
const path = 'content/ids.json';
const articlePath = 'wiki/ids.json';
type Register = Record<string, string[]>;
export function verifyArticleIds(live: Iterable<string>) {
  const previous: string[] = JSON.parse(readFileSync(articlePath, 'utf8'));
  const registered = new Set(previous);
  const current = new Set(live);
  if (
    registered.size !== previous.length ||
    previous.some((id) => !/^wiki\/[a-z0-9-]+\/[a-z0-9-]+$/.test(id))
  )
    throw new Error('Invalid Wiki bookmark register');
  const removed = previous.filter((id) => !current.has(id));
  if (removed.length)
    throw new Error(
      'Restore permanent Wiki bookmark IDs before compiling. ' +
        removed.join(', '),
    );
  return [...current].filter((id) => !registered.has(id));
}
export function verifyIds(live: Iterable<string>) {
  const previous = JSON.parse(readFileSync(path, 'utf8')) as Register;
  const registered = new Set<string>();
  for (const [topic, keys] of Object.entries(previous)) {
    if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(topic) || !keys.length)
      throw new Error('Invalid topic ' + topic);
    for (const key of keys) {
      const id = topic + '/' + key;
      if (registered.has(id))
        throw new Error('Duplicate registered card ' + id);
      registered.add(id);
    }
  }
  const current = new Set(
    Array.from(live).filter((id) => id.split('/').length === 3),
  );
  const removed = [...registered].filter((id) => !current.has(id));
  if (removed.length)
    throw new Error(
      'Restore permanent card IDs before compiling. ' +
        removed.slice(0, 20).join(', '),
    );
  return [...current].filter((id) => !registered.has(id));
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url) &&
  process.argv.includes('--write')
) {
  const ids: string[] = JSON.parse(readFileSync('.generated/ids.json', 'utf8'));
  const additions = verifyIds(ids);
  if (additions.length) {
    const groups: Register = {};
    for (const id of ids.sort()) {
      const [section, topic, key] = id.split('/');
      if (key) (groups[section + '/' + topic] ??= []).push(key);
    }
    const lines = Object.entries(groups).map(
      ([topic, keys]) =>
        '  ' + JSON.stringify(topic) + ': ' + JSON.stringify(keys),
    );
    writeFileSync(path, '{\n' + lines.join(',\n') + '\n}\n');
  }
  console.log('Newly registered card IDs', additions.length);
  const articles: string[] = JSON.parse(
    readFileSync('.generated/wiki-ids.json', 'utf8'),
  );
  const newArticles = verifyArticleIds(articles);
  if (newArticles.length)
    writeFileSync(articlePath, JSON.stringify(articles.sort(), null, 2) + '\n');
  console.log('Newly registered article IDs', newArticles.length);
}
