# Developer Guide for @fnet/up-list-files

## Overview

`@fnet/up-list-files` is a Node.js library designed to help developers traverse directories to locate files based on specific patterns. This library effectively searches the current directory and its parent directories, finding files that match user-defined criteria. This function offers utility in scenarios such as configuration file discovery, log file aggregation, or any case where files need to be identified across a directory hierarchy.

## Installation

You can install `@fnet/up-list-files` using either npm or yarn. Simply run one of the following commands in your project directory:

```sh
npm install @fnet/up-list-files
```

or

```sh
yarn add @fnet/up-list-files
```

## Usage

To use the library, import the `index` function from `@fnet/up-list-files`. This function can be called with a set of options to locate files based on specified patterns. Ensure the pattern provided is relative to the directory in which the search begins.

Here's a basic example to demonstrate usage:

```javascript
import searchFiles from '@fnet/up-list-files';

async function findFiles() {
  try {
    const files = await searchFiles({
      pattern: '*.config.js',
      nodir: true,
      dot: true
    });
    console.log('Found files:', files);
  } catch (error) {
    console.error(error.message);
  }
}

findFiles();
```

In this example, `searchFiles` looks for files ending in `.config.js`, including hidden (`dot`) files, and excludes directories (`nodir`) from the search results.

## Examples

1. **Basic Pattern Search**: Look for all JavaScript files (`*.js`) in the current and parent directories, excluding directories from the results:
   
   ```javascript
   const files = await searchFiles({ pattern: '*.js', nodir: true });
   ```

2. **Ignore Files**: Search for JSON files while ignoring `node_modules`:
   
   ```javascript
   const files = await searchFiles({
     pattern: '*.json',
     ignore: '**/node_modules/**'
   });
   ```

3. **Absolute Paths**: Return absolute file paths for matched files:

   ```javascript
   const files = await searchFiles({
     pattern: '*.md',
     absolute: true
   });
   ```

## Acknowledgement

`@fnet/up-list-files` internally uses the argument structure of the `glob` package for pattern matching semantics, allowing for flexible file lookup patterns familiar to many developers accustomed to shell or glob syntax.