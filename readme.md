# @fnet/up-list-files

## Introduction

The @fnet/up-list-files utility is designed to facilitate the process of searching for files within a specified directory. It is particularly useful when you need to locate files that match certain patterns. This tool helps streamline file searches by starting in a given directory and, if necessary, traversing upwards through the directory tree until the desired files are found.

## How It Works

The utility operates by requiring a directory and a pattern as input. It then searches for files that match this pattern in the specified directory. If no matching files are found, it continues the search in the parent directories until it either finds the files or reaches the root directory. The specified pattern can accommodate various configurations, similar to those used in the 'glob' npm package, such as ignoring certain files, following symbolic links, or including hidden files.

## Key Features

- **Pattern Matching**: Searches for files based on user-defined patterns, whether specified as a single string or an array of strings.
- **Directory Traversal**: Begins searching in a given directory and moves upwards through the directory hierarchy if needed.
- **Customizable Search**: Options to include or exclude hidden files and directories, follow symbolic links, and ignore specific paths.
- **Absolute Path Resolution**: Provides the option to return file paths as absolute paths.

## Conclusion

The @fnet/up-list-files tool offers a straightforward solution for users looking to efficiently locate files across directories. Its design focuses on simplicity and functionality, providing a useful utility for various file searching needs without unnecessary complexity.