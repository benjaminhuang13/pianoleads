import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCSV } from './csv.js';

test('quotes and newlines survive, formulas are escaped', () => {
  const [, row] = toCSV([{ studio_name: 'The "Best" Studio', notes: 'a\nb', phone: '=1+1' }]).split('\r\n');
  assert.ok(row.startsWith('"The ""Best"" Studio","","\'=1+1"'));
  assert.ok(row.endsWith('"a\nb"'));
});
