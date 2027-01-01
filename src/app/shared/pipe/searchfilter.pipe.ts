import { Pipe, PipeTransform } from '@angular/core';

/** Lower case without Polish letters, so "miod" finds "Miód". */
function simplify(text: string): string {
  return text
    .toLocaleLowerCase('pl')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/ł/g, 'l'); // the only one which is not a letter with a mark
}

@Pipe({ name: 'searchfilter' })
export class SearchfilterPipe implements PipeTransform {
  transform<T extends { name: string }>(items: T[], searchValue: string): T[] {
    if (!items || !searchValue) {
      return items;
    }
    const search = simplify(searchValue);
    return items.filter((item) => simplify(item.name).includes(search));
  }
}
