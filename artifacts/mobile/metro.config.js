const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

// ─── Start from Expo's SDK defaults — do NOT replace them ────────────────────
const config = getDefaultConfig(projectRoot);

// Extend watchFolders: add monorepo root so Metro sees hoisted packages
config.watchFolders = [monorepoRoot, ...(config.watchFolders || [])];

// Extend nodeModulesPaths: prepend both roots (deduped at runtime by Metro)
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
  ...(config.resolver.nodeModulesPaths || []),
];

// Required for pnpm: follow symlinks when resolving font/asset files
// (e.g. Ionicons.ttf lives in node_modules/.pnpm/.../Fonts/)
config.resolver.unstable_enableSymlinks = true;

module.exports = config;
