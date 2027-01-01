import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'searchfilter' })
export class SearchfilterPipe implements PipeTransform {
  transform<T extends { name: string }>(items: T[], searchValue: string): T[] {
    if (!items || !searchValue) {
      return items;
    }
    const search = searchValue.toLocaleLowerCase();
    return items.filter((item) => item.name.toLocaleLowerCase().includes(search));
  }
}
