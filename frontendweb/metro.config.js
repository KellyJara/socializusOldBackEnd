const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
  * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = async () => {
  const defaultConfig = await getDefaultConfig(__dirname);
  const {
    resolver: { sourceExts, assetExts },
  } = defaultConfig;

  return mergeConfig(defaultConfig, {
    transformer: {
      babelTransformerPath: require.resolve('react-native-svg-transformer'),
      getTransformOptions: async () => ({
        transform: {
          experimentalImportSupport: false,
          inlineRequires: true,
        },
      }),
    },
    resolver: {
      assetExts: assetExts.filter(ext => ext !== 'css' && ext !== 'svg'), // Exclude 'css' and 'svg' from the default asset extensions
      sourceExts: [...sourceExts, 'native.js', 'svg', 'png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svgx', 'tsx'], // Ajout de 'tsx' pour TypeScript
    },
  });
};

module.exports = config;
