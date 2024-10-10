# @fnet/up-list-files Developer Guide

## Overview

The `@fnet/up-list-files` library provides a simple utility for listing files in a directory that match specified patterns. It leverages flexible pattern matching to allow developers to efficiently search for files within a project directory, accommodating various configuration options like ignoring certain files, including hidden files, and following symbolic links.

## Installation

To install `@fnet/up-list-files`, you can use either npm or yarn:

```bash
npm install @fnet/up-list-files
```

or

```bash
yarn add @fnet/up-list-files
```

## Usage

This library is ideal for applications where you need to dynamically locate or process files based on specific patterns, such as asset management, file organization, or content generation scripts.

### Basic Usage

Import the library and utilize the provided `index` function to search for files:

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  dir: './src',      // The directory to search in
  pattern: '*.js',   // Pattern(s) of filenames to match
  nodir: true,       // Whether to only return files (exclude directories)
});

// Output the result
console.log(files);
```

### Configurable Options

- `dir`: The directory to start searching from. Defaults to the current working directory.
- `pattern`: Filename pattern(s) to match, either a string or an array of strings.
- `nodir`: Exclude directories from the results. Default is `false`.
- `dot`: Include files starting with a dot. Default is `true`.
- `absolute`: Return absolute paths. Default is `true`.
- `ignore`: Patterns to exclude from matching.
- `follow`: Follow symbolic links.
- `matchBase`: Perform base matching, allowing the pattern to match against the full path instead of just the basename.

## Examples

### Find all JavaScript files

```javascript
import listFiles from '@fnet/up-list-files';

const jsFiles = listFiles({
  dir: './src',
  pattern: '**/*.js',
});

console.log(jsFiles);
```

### Ignore Certain Files

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  dir: './src',
  pattern: '**/*',
  ignore: ['node_modules/**', '**/*.test.js'],
});

console.log(files);
```

## Acknowledgement

This library is built to be simple and intuitive for developers. If you have any contributions or suggestions, feel free to participate or reach out.

Thank you for using `@fnet/up-list-files`!