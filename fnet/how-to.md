# Developer Guide for @fnet/up-list-files

## Overview

The `@fnet/up-list-files` library is a utility designed to help developers efficiently search and list files within a directory structure. By leveraging pattern matching similar to the `glob` package, it allows developers to specify patterns to find files, with options to control visibility, recursion, and path formats. This makes it ideal for any node.js project that requires file traversal and discovery.

## Installation

To include `@fnet/up-list-files` in your project, you can use either npm or yarn:

```bash
npm install @fnet/up-list-files
```

or

```bash
yarn add @fnet/up-list-files
```

## Usage

The main function provided by the library is the `index` function, which is used to list files in a directory structure based on specified patterns and options.

### Basic Usage

To utilize the library, you will need to import it and then call the `index` function with the desired parameters. Here’s an example:

```javascript
import listFiles from '@fnet/up-list-files';

const options = {
  dir: './src',            // Directory to start searching
  pattern: ['*.js'],       // Pattern to match files
  nodir: true,             // Do not include directories in results
  dot: true,               // Include dotfiles
  absolute: false,         // Return relative paths
  ignore: ['node_modules'],// Ignore specific paths
};

const files = listFiles(options);

console.log(files);
```

### Advanced Usage

For more specific needs, such as searching beyond the initial directory or requiring verbose logs during the file search, adjust the options as necessary:

```javascript
const options = {
  dir: './src',
  pattern: ['*.js', '*.jsx'],
  nodir: true,
  dot: true,
  absolute: true,        // Return absolute paths
  ignore: ['node_modules'],
  follow: true,          // Follow symbolic links
  matchBase: true,       // Match patterns against the base name
  verbose: true,         // Print directories as they are searched
};

const files = listFiles(options);

files.forEach(file => {
  console.log(`File found: ${file}`);
});
```

## Examples

Here are some scenarios showing how `@fnet/up-list-files` can be used:

**Example 1: Getting JavaScript files in a directory**

```javascript
const jsFiles = listFiles({
  dir: './lib',
  pattern: ['*.js'],
});
console.log(jsFiles);
```

**Example 2: Including dotfiles and searching recursively**

```javascript
const dotAndJsFiles = listFiles({
  dir: './app',
  pattern: ['*.js', '.*'],
  dot: true,
  follow: true,
});
console.log(dotAndJsFiles);
```

**Example 3: Ignoring specific directories**

```javascript
const filesExcludingNodeModules = listFiles({
  dir: './project',
  pattern: ['*'],
  ignore: ['node_modules', 'dist'],
});
console.log(filesExcludingNodeModules);
```

## Acknowledgement

This project builds upon concepts inspired by file pattern matching utilities and open-source software practices. We acknowledge contributions from the Node.js community in enhancing file system navigation capabilities.