module.exports = {
  presets: ['module:@react-native/babel-preset', '@babel/preset-react', '@babel/preset-flow'],
  plugins: [
    '@babel/plugin-proposal-export-namespace-from',
    'react-native-reanimated/plugin',
    [
      '@babel/plugin-transform-private-property-in-object', // Modified plugin name
      { "loose": true } // Explicitly set the "loose" option to true
    ],
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: '.env',
        blacklist: null,
        whitelist: null,
        safe: false,
        allowUndefined: true,
      },
    ],
  ],
};
