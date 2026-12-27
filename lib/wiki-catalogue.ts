import catalogue from '../.generated/wiki.json' with { type: 'json' };
import { wikiDirectory } from './wiki.ts';

export const wiki = wikiDirectory(catalogue.entries);
export const wikiVersion = catalogue.version;
