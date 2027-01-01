/** Lower case without Polish letters, so "miod" finds "Miód". */
export function simplify(text: string): string {
  return text
    .toLocaleLowerCase('pl')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/ł/g, 'l'); // the only one which is not a letter with a mark
}
