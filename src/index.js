import path from 'node:path';
import { fileURLToPath } from 'node:url';
import listFiles from '@fnet/list-files';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// @ai: @fnet/list-files use same args structure as 'glob' npm package
// @ai: Main idea is here to find files in the current directory and all parent directories
export default async ({ dir = __dirname, pattern, nodir, dot, ignore, absolute, matchBase, follow }) => {
  if (!pattern) {
    throw new Error('A pattern must be provided.');
  }

  // If pattern is an array, ensure all elements are relative paths
  if (Array.isArray(pattern)) {
    for (const p of pattern) {
      if (path.isAbsolute(p)) {
        throw new Error('All patterns in the array must be relative paths.');
      }
    }
  } else if (typeof pattern === 'string') {
    // If it's a string, check if it's a relative path
    if (path.isAbsolute(pattern)) {
      throw new Error('The pattern must be a relative path.');
    }
  } else {
    throw new Error('The pattern must be a string or an array of strings.');
  }

  let currentDir = dir;

  while (currentDir !== path.parse(currentDir).root) {
    // Use @fnet/list-files to list files based on the pattern
    const files = listFiles({
      dir: currentDir,
      pattern,
      ignore,
      absolute,
      matchBase,
      follow,
      nodir,
      dot
    });

    // If files are found, return them
    if (files.length > 0) {
      return files;
    }

    // Move up one directory level
    currentDir = path.dirname(currentDir);
  }

  return null;
};