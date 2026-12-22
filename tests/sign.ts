import { expect } from '@playwright/test';

export const fsw = 'AS10011S10019S2ea04S2ea48M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510';
// Worked from the FSW and SWU technical notes, in prefix, bounds and signbox order.
export const swu = String.fromCodePoint(
  0x1d800, 0x40012, 0x4001a, 0x4b7c5, 0x4b809,
  0x1d803, 0x1d91d, 0x1d929,
  0x4001a, 0x1d8f0, 0x1d8ed,
  0x40012, 0x1d908, 0x1d8e4,
  0x4b7c5, 0x1d90d, 0x1d908,
  0x4b809, 0x1d8f7, 0x1d910
);

const parsedSign = {
  sequence: ['S10011', 'S10019', 'S2ea04', 'S2ea48'],
  box: 'M', max: [523, 535],
  spatials: [
    { symbol: 'S10019', coord: [478, 475] },
    { symbol: 'S10011', coord: [502, 466] },
    { symbol: 'S2ea04', coord: [507, 502] },
    { symbol: 'S2ea48', coord: [485, 510] }
  ]
};

export function expectProcessedSign(output: string) {
  const [parsed, unicode, recovered] = output.trim().split(/\r?\n/);
  expect(JSON.parse(parsed)).toEqual(parsedSign);
  expect(unicode).toBe(swu);
  expect(recovered).toBe(fsw);
}
