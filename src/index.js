import path from 'node:path';
import listFiles from '@fnet/list-files';

// @ai: Parameters are same as 'glob' nmp package. So we can use the same documentation.
export default ({ dir,
  pattern = ["*"],
  nodir = false,
  dot = true,
  absolute = false,
  ignore = [],
  follow = false,
  matchBase = false,
  verbose = false }) => {

  dir = dir || process.cwd();
  dir = path.resolve(dir);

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

  // let ignoreList = Array.isArray(ignore) ? [...ignore] : [ignore];

  while (currentDir !== path.parse(currentDir).root) {

    if (verbose) console.log(`Searching in ${currentDir}`);

    // Use @fnet/list-files to list files based on the pattern
    const files = listFiles({
      dir: currentDir,
      pattern: pattern,
      nodir: nodir,
      dot: dot,
      absolute: absolute,
      ignore: ignore,
      follow: follow,
      matchBase: matchBase,
    });

    // If files are found, return them
    if (files.length > 0) {
      if (!absolute) {
        return files.map(file => path.join(path.relative(dir, currentDir),file));
      }
      else return files;
    }

    // Add the current directory to the ignore list
    // ignoreList.push(`${currentDir}/**`);
    // ignoreList = Array.isArray(ignore) ? [...ignore, `${currentDir}/**`] : [ignore, `${currentDir}/**`];

    // Move up one directory level
    currentDir = path.dirname(currentDir);
  }

  return null;
};