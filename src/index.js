import path from 'node:path';
import { fileURLToPath } from 'node:url';
import listFiles from '@fnet/list-files';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// @ai: Parameters are same as 'glob' nmp package. So we can use the same documentation.
export default async ({ dir = __dirname, pattern, nodir = false, dot = false, absolute = true, ignore = [], follow = false, matchBase = false }) => {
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
    const ignoreList = Array.isArray(ignore) ? [...ignore] : [ignore];

    while (currentDir !== path.parse(currentDir).root) {
        // Use @fnet/list-files to list files based on the pattern
        const files = listFiles({
            dir: currentDir,
            pattern: pattern,
            nodir: nodir,
            dot: dot,
            absolute: absolute,
            ignore: ignoreList, // Apply the dynamic ignore list
            follow: follow,
            matchBase: matchBase,
        });

        // If files are found, return them
        if (files.length > 0) {
            return files;
        }

        // Add the current directory to the ignore list
        ignoreList.push(`${currentDir}/**`);

        // Move up one directory level
        currentDir = path.dirname(currentDir);
    }

    return null;
};