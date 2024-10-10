# Developer Guide for @fnet/up-list-files

## Overview

The `@fnet/up-list-files` library is designed to help developers efficiently search for and list files within a directory hierarchy. This tool is particularly useful for projects where dynamic file access or manipulation is required, allowing developers to focus on specific file matching patterns while traversing directories. The core functionality is exposed through a simple yet flexible API, providing options to filter by pattern, handle directory inclusion/exclusion, and return absolute paths.

## Installation

To install the `@fnet/up-list-files` library, use either npm or yarn:

```bash
npm install @fnet/up-list-files

# or, if you prefer yarn

yarn add @fnet/up-list-files
```

## Usage

Here's how to use the `@fnet/up-list-files` library in a typical Node.js application:

```javascript
import listFiles from '@fnet/up-list-files';

const options = {
  dir: '/path/to/start/directory',
  pattern: '*.js', // Patterns to match files
  nodir: true, // Exclude directories from results
  dot: false, // Include dotfiles if true
  absolute: true, // Return absolute paths
  ignore: ['node_modules/**'], // Patterns to ignore
  follow: true, // Follow symbolic links
  matchBase: true // Match pattern against the base name
};

// Obtain a list of files based on the given pattern and options
const matchingFiles = listFiles(options);

if (matchingFiles) {
  console.log('Files found:', matchingFiles);
} else {
  console.log('No files found matching the criteria.');
}
```

## Examples

### Example 1: Basic File Listing

To list all JavaScript files in the current directory:

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  pattern: '*.js'
});

console.log(files);
```

### Example 2: Excluding Directories

To list all text files, excluding directories from the results:

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  pattern: '*.txt',
  nodir: true
});

console.log(files);
```

### Example 3: Handling Dotfiles

To include dotfiles in the search result:

```javascript
import listFiles from '@fnet/up-list-files';

const files = listFiles({
  pattern: '*',
  dot: true
});

console.log(files);
```

## Acknowledgement

This library utilizes internal concepts similar to existing solutions such as `glob`, providing a focused means to work with file patterns and directory listing. 

This guide should provide a solid foundation for leveraging `@fnet/up-list-files` in your applications. For any specific uses or additional details, consult further documentation or explore the API.