/** Today's date, e.g. "Piątek, 1 stycznia"; the next one that day gets "(2)". */
export function defaultListName(takenNames: string[]): string {
  const date = new Date().toLocaleDateString('pl', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const name = date[0].toLocaleUpperCase('pl') + date.slice(1);
  let number = 1;
  const numbered = () => (number === 1 ? name : `${name} (${number})`);
  while (takenNames.includes(numbered())) number++;
  return numbered();
}
