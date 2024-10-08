# @fnet/up-list-files

The `@fnet/up-list-files` project is a utility designed to help users locate files across the current directory and all its parent directories. The core functionality revolves around searching for files that match a specified pattern, using the familiar structure of arguments that is similar to the 'glob' npm package.

## How It Works

This utility operates by recursively traversing upwards through the directory hierarchy, starting from a specified directory (or the directory where the script is executed by default). By using a specified pattern, the utility searches for matching files in each directory until it reaches the root directory. The search is performed using the `@fnet/list-files` function, which executes the file matching according to the given pattern and options.

## Key Features

- **Pattern Matching:** Allows for flexible file searching using patterns, similar to the ones used in 'glob'.
- **Recursive Directory Search:** Automatically moves up through parent directories to find files.
- **Multiple Options:** Supports various options like ignoring directories, considering hidden files, and more, to refine the search.

## Conclusion

`@fnet/up-list-files` is a straightforward utility tool for users who need to efficiently search for files across directory levels. With its simple pattern-based search and directory traversal, it offers a practical solution for file-finding tasks without unnecessary complexity.