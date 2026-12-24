import ka from './ka';
import en from './en';

export const dictionaries = { ka, en };

/** Every JSON file in a content folder becomes one entry; the file name is its URL slug. */
function toEntries(files) {
  return Object.entries(files).map(([path, data]) => ({
    ...data,
    slug: path.split('/').pop().replace('.json', ''),
  }));
}

export const projects = toEntries(
  import.meta.glob('./projects/*.json', { eager: true, import: 'default' }),
).sort((a, b) => a.order - b.order);

export const posts = toEntries(
  import.meta.glob('./posts/*.json', { eager: true, import: 'default' }),
).sort((a, b) => b.date.localeCompare(a.date));
