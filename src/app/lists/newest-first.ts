import { List } from 'src/core/interface/list';

export function newestFirst(lists: List[]): List[] {
  return [...lists].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}
