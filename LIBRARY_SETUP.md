# Library Setup Summary

Your toast library has been converted into an npm-ready package! Here's what was changed:

## Key Changes Made

### 1. **Library Entry Point** (`src/index.ts`)

- Created main export file that exports all public APIs
- Exports: `ToastProvider`, `useToast`, `ToastContainer`, `ToastItem`, `toast`, and types

### 2. **Build Configuration** (`vite.config.ts`)

- Added library build mode
- Configures Vite to build as a library (ESM and CJS formats)
- Externalizes peer dependencies
- Generates both `.mjs` (ESM) and `.cjs` (CommonJS) outputs

### 3. **TypeScript Configuration** (`tsconfig.lib.json`)

- Separate TypeScript config for library builds
- Generates declaration files (`.d.ts`) for TypeScript support
- Excludes development files from build

### 4. **Package Configuration** (`package.json`)

- Removed `"private": true` to allow publishing
- Added library metadata (description, keywords, etc.)
- Configured `main`, `module`, `types`, and `exports` fields
- Moved React dependencies to `peerDependencies`
- Added `build:lib` script for library builds
- Added `prepublishOnly` script to auto-build before publishing

### 5. **NPM Ignore** (`.npmignore`)

- Excludes development files from npm package
- Only includes `dist`, `src/styles.css`, and `README.md`

### 6. **Documentation**

- Updated `README.md` with installation and usage instructions
- Created `PUBLISHING.md` with publishing guide

## Next Steps

### 1. Test the Build

```bash
npm run build:lib
```

This will:

- Generate TypeScript declaration files in `dist/`
- Bundle the library as ESM and CJS formats

### 2. Update Package Information

Before publishing, update in `package.json`:

- `name`: Choose a unique name (check npm availability)
- `version`: Start with `1.0.0`
- `author`: Your name/email
- `repository`: Your GitHub repo URL (if applicable)

### 3. Test Locally (Optional)

```bash
npm pack
# Creates a .tgz file you can test in another project
```

### 4. Publish to npm

```bash
npm login
npm publish
```

## Important Notes

### Tailwind CSS Requirement

Since your library uses Tailwind CSS classes, users must:

1. Have Tailwind CSS configured in their project
2. Include `node_modules/n-toast` in their Tailwind content paths
3. Have the required Tailwind utilities available

This is documented in the README.

### Peer Dependencies

Users need to install:

- `react` (^18.0.0 || ^19.0.0)
- `react-dom` (^18.0.0 || ^19.0.0)
- `framer-motion` (^10.0.0 || ^11.0.0 || ^12.0.0)
- `lucide-react` (^0.200.0 || ^0.300.0 || ^0.500.0)
- `clsx` (^2.0.0)
- `tailwind-merge` (^2.0.0 || ^3.0.0)

## Development vs Library Build

- **Development**: `npm run dev` - Uses full Vite config with Tailwind plugin
- **Library Build**: `npm run build:lib` - Builds library without bundling dependencies

## File Structure After Build

```
dist/
  ├── index.mjs      # ESM bundle
  ├── index.cjs      # CommonJS bundle
  └── index.d.ts     # TypeScript declarations
```

Your library is now ready to be published! 🎉
