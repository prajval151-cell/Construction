import { getCollection, type CollectionEntry } from 'astro:content';

export type Pkg = CollectionEntry<'packages'>;

export async function getPackages(): Promise<Pkg[]> {
  return (await getCollection('packages')).sort((a, b) => a.data.order - b.data.order);
}

/** Split "Cement: Ramco / Dalmia" into a key and a value. Items with no key ("Soil test report") are features: key = the item, value = "Included". */
export function splitItem(item: string): { key: string; value: string } {
  const i = item.indexOf(': ');
  if (i > 0 && i < 48) return { key: item.slice(0, i).trim(), value: item.slice(i + 2).trim() };
  const dash = item.indexOf(' - ');
  if (dash > 0 && dash < 48) return { key: item.slice(0, dash).trim(), value: item.slice(dash + 3).trim() };
  return { key: item.trim(), value: 'Included' };
}

/** Packages name the same thing differently ("Red Brick" / "Chamber Bricks", "M Sand" / "River Sand"). Put them on one comparison row. */
function alias(key: string, value: string): { label: string; value: string } {
  const k = key.toLowerCase();
  if (k.includes('brick')) return { label: 'Bricks', value: `${key}: ${value}` };
  if (k.includes('sand')) {
    const v = value.toLowerCase();
    if (v.includes('plaster')) return { label: 'Sand for plastering', value: key };
    if (v.includes('masonry') || v.includes('block')) return { label: 'Sand for masonry', value: key };
  }
  if (/^wall tiles?$/.test(k)) return { label: 'Wall Tiles', value };
  if (k.endsWith('overhead tank')) return { label: 'Overhead Tank', value: k === 'overhead tank' ? value : `${key.replace(/ overhead tank$/i, '')}, ${value}` };
  return { label: key, value };
}

const norm = (k: string) => k.toLowerCase().replace(/[^a-z0-9]/g, '');

export interface CompareRow { label: string; values: (string | null)[] }
export interface CompareGroup { group: string; rows: CompareRow[] }

/** Lines every package's specs up by group and key, for the comparison table. Missing = null. */
export function buildComparison(pkgs: Pkg[]): CompareGroup[] {
  const groups: CompareGroup[] = [];
  for (const pkg of pkgs) {
    for (const g of pkg.data.specs) {
      if (!groups.find((x) => x.group === g.group)) groups.push({ group: g.group, rows: [] });
    }
  }
  for (const group of groups) {
    const rowIndex = new Map<string, CompareRow>();
    pkgs.forEach((pkg, col) => {
      const items = pkg.data.specs.find((s) => s.group === group.group)?.items ?? [];
      for (const item of items) {
        const split = splitItem(item);
        const { label: key, value } = alias(split.key, split.value);
        let row = rowIndex.get(norm(key));
        if (!row) {
          row = { label: key, values: pkgs.map(() => null) };
          rowIndex.set(norm(key), row);
          group.rows.push(row);
        }
        row.values[col] = row.values[col] ? `${row.values[col]}; ${value}` : value;
      }
    });
  }
  return groups;
}
