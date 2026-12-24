import { test, expect, afterAll } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upListFiles from '../.workspace/bun/dist/default/esm/index.js';

const ROOT = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'fnet-up-list-files-test-')));
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }));

test('finds files in current dir, climbs parent dirs, and supports absolute paths', () => {
  const parent = path.join(ROOT, 'workspace');
  const child = path.join(parent, 'packages', 'app');
  fs.mkdirSync(child, { recursive: true });
  fs.writeFileSync(path.join(parent, 'marker.fnet'), 'ok\n');
  fs.writeFileSync(path.join(child, 'local.txt'), 'hi\n');

  expect(upListFiles({ dir: child, pattern: '*.txt', nodir: true })).toEqual(['local.txt']);
  expect(upListFiles({ dir: child, pattern: 'marker.fnet', nodir: true })).toEqual([
    path.join('..', '..', 'marker.fnet'),
  ]);
  expect(upListFiles({ dir: child, pattern: 'marker.fnet', nodir: true, absolute: true })).toEqual([
    path.join(parent, 'marker.fnet'),
  ]);
  expect(upListFiles({ dir: child, pattern: 'definitely-missing-file-xyz.999', nodir: true })).toBeNull();
});

test('refuses absolute patterns', () => {
  const abs = path.join(ROOT, '*.txt');
  expect(() => upListFiles({ dir: ROOT, pattern: abs })).toThrow(/relative path/);
  expect(() => upListFiles({ dir: ROOT, pattern: [abs] })).toThrow(/relative paths/);
});
