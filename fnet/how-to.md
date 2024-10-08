# Developer Guide for `@fnet/up-list-files`

## Overview

The `@fnet/up-list-files` library provides developers with an efficient way to list files in a directory using patterns, similar to the functionality offered by the `glob` package. The core feature of this library is its ability to find files within a directory tree that match a specified pattern, making it suitable for tasks like file management and search operations within a project.

## Installation

To use the `@fnet/up-list-files` library in your project, you can install it via npm or yarn:

```bash
npm install @fnet/up-list-files
```

Or, if you prefer using yarn:

```bash
yarn add @fnet/up-list-files
```

## Usage

The library provides a default export function which can be called with a set of options to retrieve files matching certain criteria. Below is an example demonstrating a typical usage scenario:

```javascript
import listFiles from '@fnet/up-list-files';

// Optionally specify your directory
const directoryPath = '/path/to/start';

(async () => {
  try {
    const files = await listFiles({
      dir: directoryPath,
      pattern: '**/*.js', // Pattern to match JavaScript files
      nodir: true,        // Ignore directories
      dot: true,          // Include files starting with a dot
      absolute: true,     // Return absolute paths
      ignore: ['node_modules/**'], // Ignore the node_modules directory
    });

    console.log('Files found:', files);
  } catch (error) {
    console.error('Error listing files:', error.message);
  }
})();
```

## Examples

Here are some concise examples demonstrating the library's core functionality:

### Example 1: List All JavaScript Files

```javascript
const files = await listFiles({
  pattern: '**/*.js' // Find all JavaScript files
});
console.log(files);
```

### Example 2: Exclude Specific Directories

```javascript
const files = await listFiles({
  pattern: '**/*.css',         // Find all CSS files
  ignore: ['dist/**', 'build/**'] // Exclude dist and build directories
});
console.log(files);
```

### Example 3: Including Hidden Files

```javascript
const files = await listFiles({
  pattern: '**/*.*',
  dot: true // Include hidden files (dotfiles)
});
console.log(files);
```

## Acknowledgment

The functionality of `@fnet/up-list-files` aligns closely with the `glob` npm package's pattern options, providing familiar and flexible usage for those already acquainted with `glob`-style patterns.

By using this guide, developers can effectively incorporate `@fnet/up-list-files` into their projects to streamline file manipulation tasks.