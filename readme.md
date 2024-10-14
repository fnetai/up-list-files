# @fnet/up-list-files

## Introduction

The `@fnet/up-list-files` project is a utility designed to help users search for files within a specified directory or the current working directory if none is specified. It aims to provide a convenient way to locate files based on specific patterns, offering flexibility through various search options.

## How It Works

This tool operates by searching a given directory, or its parent directories if needed, to find files that match a provided pattern. You can specify the type of files you want to include or exclude by adjusting the search parameters such as directory depth, file visibility (including hidden files), and other pattern-related options.

## Key Features

- **Pattern Matching**: Search for files using patterns that can be specified as strings or arrays.
- **Directory Navigation**: Automatically climbs up directory levels in search of files that match the pattern.
- **File Type Filtering**: Can filter results to include only files or directories, depending on user preference.
- **Hidden Files**: Allows for inclusion or exclusion of hidden files in the search results.
- **Absolute Paths**: Optionally retrieves file paths as absolute or relative to the starting directory.

## Conclusion

`@fnet/up-list-files` serves as a practical tool for users looking to efficiently search for files based on specific patterns within a directory. With straightforward functionality and various customizable options, it helps in managing file searches with ease.