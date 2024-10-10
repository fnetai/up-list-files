# Developer Guide for @fnet/up-list-files

## Overview

The `@fnet/up-list-files` library is a simple tool designed for developers who need to search for files in their directory structure by matching specific patterns. Its core functionality revolves around allowing users to locate files based on flexible criteria, making file management tasks more convenient and efficient. Developers can utilize this public API to perform file searches with various options such as filtering by pattern, excluding directories, and more.

## Installation

To install `@fnet/up-list-files`, use either npm or yarn. It's easy and straightforward:

Using npm:
```sh
npm install @fnet/up-list-files
```

Using yarn:
```sh
yarn add @fnet/up-list-files
```

## Usage

Here's a basic example of how to use the library in a real-world scenario to find files in a directory according to specific patterns:

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  dir: './src',           // Directory to search in
  pattern: ['*.js'],      // File patterns to match
  nodir: true,            // Exclude directories in results
  dot: false,             // Exclude dotfiles
  absolute: true,         // Return absolute paths
  ignore: ['node_modules/**'],  // Patterns to ignore
  verbose: true           // Enable logging
});

console.log('Found files:', files);
```

## Examples

Below are some examples showcasing typical use cases for the library:

1. **Find All JavaScript Files**:
   ```javascript
   const jsFiles = listFiles({
     dir: './project',
     pattern: ['**/*.js'],
     nodir: true
   });
   console.log('JavaScript Files:', jsFiles);
   ```

2. **Include Hidden Files**:
   ```javascript
   const allFiles = listFiles({
     dir: './config',
     pattern: ['*'],
     dot: true
   });
   console.log('All Files Including Hidden:', allFiles);
   ```

3. **Ignore Specific Directories**:
   ```javascript
   const srcFiles = listFiles({
     dir: './app',
     pattern: ['**/*.ts'],
     ignore: ['dist/**', 'node_modules/**']
   });
   console.log('Source Files:', srcFiles);
   ```

Each example demonstrates how you can adjust the parameters to suit your needs, making the library flexible for various file searching and organization tasks.

## Acknowledgement

We extend our gratitude to any contributors who have helped develop and maintain this library, ensuring that it meets the needs of developers efficiently.