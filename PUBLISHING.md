# Publishing Guide

## Prerequisites

1. Create an npm account if you don't have one: https://www.npmjs.com/signup
2. Login to npm from your terminal: `npm login`

## Steps to Publish

1. **Update version in package.json**

   ```bash
   npm version patch  # for bug fixes (1.0.0 -> 1.0.1)
   npm version minor  # for new features (1.0.0 -> 1.1.0)
   npm version major  # for breaking changes (1.0.0 -> 2.0.0)
   ```

2. **Build the library**

   ```bash
   npm run build:lib
   ```

3. **Test the build locally** (optional)

   ```bash
   npm pack
   # This creates a .tgz file you can test in another project
   ```

4. **Publish to npm**

   ```bash
   npm publish
   ```

5. **Publish to GitHub** (if you have a repository)
   ```bash
   git add .
   git commit -m "Release v1.0.0"
   git tag v1.0.0
   git push origin main
   git push origin --tags
   ```

## Updating package.json

Before publishing, make sure to update:

- `name`: Choose a unique name (check npm if it's available)
- `version`: Start with 1.0.0
- `description`: Clear description of your library
- `author`: Your name/email
- `repository`: Your GitHub repository URL (if applicable)
- `license`: Usually MIT

## Testing Before Publishing

1. Create a test project
2. Install your local package:
   ```bash
   npm install /path/to/n-toast-library
   ```
3. Test all features work correctly
4. Verify TypeScript types are working

## After Publishing

Users can install your library with:

```bash
npm install n-toast
```
