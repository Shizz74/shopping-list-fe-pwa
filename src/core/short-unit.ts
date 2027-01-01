const SHORT_UNITS: Record<string, string> = {
  sztuk: 'szt',
  gram: 'g',
  kilogramów: 'kg',
};

export function shortUnit(unit: string): string {
  return SHORT_UNITS[unit?.toLowerCase().trim()] ?? unit ?? '';
}
