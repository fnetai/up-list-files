# @fnet/up-list-files

The `@fnet/up-list-files` package is a simple utility designed to help you locate files within a directory and its parent directories based on a specified pattern. By leveraging this tool, you can easily search for files without having to manually navigate through folders. It acts as a convenient solution for quickly scanning directories, making it an effective tool for developers and users looking to manage and organize their files.

## How It Works

This tool works by taking a directory and a file pattern as input. It searches the specified directory (or the current directory by default) and its parent directories to find files matching the given pattern. If files matching the criteria are found, it returns them, otherwise, it continues to search upwards through the parent directories.

## Key Features

- **Pattern-Based Search**: Specify file patterns to find files using comprehensive glob-style syntax similar to what's used in the 'glob' npm package.
- **Recursive Search**: Automatically searches through the current directory and progressively through parent directories.
- **Flexible Options**:
  - Ignore certain files or directories from search results.
  - Choose to include or exclude directories in the results.
  - Respect dotfiles based on user preference.
  - Opt for absolute or relative file paths in the results.

## Conclusion

`@fnet/up-list-files` offers a straightforward method for identifying files within nested directory structures. It saves the user from manually searching through folders, providing an automated and efficient solution for file listing based on a defined pattern. This utility is user-centric and easy to integrate into various projects, offering pragmatic functionalities without any unnecessary complexity.