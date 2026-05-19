const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const fs = require('fs');

// Read tsconfig to sync path aliases into Metro config
const tsconfigPath = path.resolve(__dirname, 'tsconfig.json');
const tsconfigRaw = JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));
const tsconfigPaths = tsconfigRaw.compilerOptions?.paths;

const config = getDefaultConfig(__dirname);

// Convert tsconfig path aliases into Metro resolver.extraNodeModules
if (tsconfigPaths) {
  const extraNodeModules = {};
  const projectRoot = config.projectRoot;

  for (const alias in tsconfigPaths) {
    // Strip the /* suffix, e.g. '@/*' -> '@'
    const aliasKey = alias.replace(/\/\*$/, '');
    const dest = tsconfigPaths[alias][0].replace(/\/\*$/, '');
    const resolvedDest = path.resolve(projectRoot, dest);

    // Support both with and without trailing slash/alias segment
    extraNodeModules[aliasKey] = resolvedDest;
    // Also add alias with / to cover deeper paths like '@/src/screens/...'
    extraNodeModules[aliasKey + '/'] = resolvedDest + '/';

    console.log(`  [metro] Path alias: "${aliasKey}" -> "${resolvedDest}"`);
  }

  config.resolver = config.resolver || {};
  config.resolver.extraNodeModules = {
    ...extraNodeModules,
    ...(config.resolver.extraNodeModules ?? {}),
  };
}

// Enable symlinks and node_modules resolution stability
config.resolver = config.resolver || {};
config.resolver.unstable_enableSymlinks = false;

module.exports = config;
