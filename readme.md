# @fnet/up-list-files

## Introduction

@fnet/up-list-files is a utility designed to simplify the process of searching for files within a directory structure. It enhances file search by utilizing specified patterns, providing users with a flexible tool to locate files efficiently. This project is particularly useful for developers or individuals needing to organize or manipulate files based on specific search criteria.

## How It Works

The utility operates by traversing a directory to find files that match a given pattern. Users can specify various options, such as whether to include directories in the results, handle hidden files, or provide results as absolute paths. By integrating with the `@fnet/list-files` module, it efficiently lists files by following the user-defined criteria in the search parameters.

## Key Features

- **Pattern-Based Search**: Users can specify search patterns to locate files matching specific criteria.
- **Directory Control**: Option to include or exclude directories from the search results.
- **Hidden Files Handling**: Flexibility to include dotfiles (hidden files) in the search.
- **Absolute Paths**: Option to return file paths as absolute rather than relative paths.
- **Ignore Patterns**: Ability to exclude certain files or directories from the results using ignore patterns.
- **Directory Traversal**: Automatically traverses up directory levels if the pattern isn't found in the current directory.
- **Links Handling**: Supports following symbolic links if required.

## Conclusion

@fnet/up-list-files is a practical tool for conducting file searches within a directory based on specific patterns and criteria. It offers a straightforward way to manage and locate files without unnecessary complexity, making it a handy utility for file organization tasks.