import test from 'node:test';
import assert from 'node:assert/strict';
import { filterFiles } from '../src/app/lib/fileSearch.ts';

const files = Object.freeze([
  Object.freeze({ id: 1, name: 'Relatório.pdf' }),
  Object.freeze({ id: 2, name: 'estoque.xlsx' }),
  Object.freeze({ id: 3, name: 'RELATORIO_anual.pdf' }),
]);

test('matches case, accents and surrounding whitespace', () => {
  assert.deepEqual(filterFiles(files, '  RELATORIO  ').map(x => x.id), [1, 3]);
  assert.deepEqual(filterFiles(files, 'relatório').map(x => x.id), [1, 3]);
});
test('empty queries preserve order and return a separate array', () => {
  const result = filterFiles(files, '   ');
  assert.deepEqual(result, files);
  assert.notEqual(result, files);
});
test('unmatched query and empty input return no files', () => {
  assert.deepEqual(filterFiles(files, 'missing'), []);
  assert.deepEqual(filterFiles([], 'pdf'), []);
});
test('literal punctuation is not interpreted as regex', () => {
  assert.deepEqual(filterFiles(files, '.pdf').map(x => x.id), [1, 3]);
  assert.deepEqual(filterFiles(files, '.*'), []);
});
