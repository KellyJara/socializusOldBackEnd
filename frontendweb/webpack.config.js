const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin'); // Pour type-checking parallèle
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin; // Pour analyser le bundle

module.exports = {
  mode: 'production', // Ajouté pour un build prod correct
  entry: path.join(__dirname, 'index.web.js'),
  output: {
    path: path.resolve(__dirname, 'web-build'),
    filename: '[name].[contenthash].js', // Utilise le hash pour le cache busting
    publicPath: '/',
    clean: true, // Nettoie le dossier de sortie
  },
  devtool: 'source-map',
  cache: {
    type: 'filesystem', // Active le cache pour accélérer les builds
    cacheDirectory: path.resolve(__dirname, '.webpack_cache'),
  },
  module: {
    rules: [
      {
        // Gestion des .ts et .tsx
        test: /\.(ts|tsx)$/,
        exclude: /node_modules\/(?!(react-native-fs)\/)/,
        use: [
          {
            loader: 'babel-loader',
            options: {
              presets: [
                '@babel/preset-env',
                ['@babel/preset-react', { runtime: 'automatic' }], // Mise à jour ici
                '@babel/preset-typescript',
              ],
              plugins: [
                '@babel/plugin-proposal-export-namespace-from',
                'react-native-reanimated/plugin',
                ['@babel/plugin-transform-class-properties', { loose: true }],
                ['@babel/plugin-transform-private-property-in-object', { loose: true }],
                ['@babel/plugin-transform-private-methods', { loose: true }],
                [
                  'module:react-native-dotenv',
                  {
                    moduleName: '@env',
                    path: '.env',
                    allowUndefined: true,
                  },
                ],
              ],
              cacheDirectory: true, // Active le cache Babel
            },
          },
          {
            loader: 'ts-loader',
            options: {
              transpileOnly: true, // Type-checking géré par ForkTsChecker
            },
          },
        ],
      },
      {
        // Gestion des .js et .jsx
        test: /\.(js|jsx)$/,
        exclude: /node_modules\/(?!(react-native|@react-native-community\/datetimepicker|react-native-fs|react-native-toast-message)\/)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
              ['@babel/preset-react', { runtime: 'automatic' }], // Mise à jour ici
            ],
            plugins: [
              '@babel/plugin-proposal-export-namespace-from',
              'react-native-reanimated/plugin',
              ['@babel/plugin-transform-class-properties', { loose: true }],
              ['@babel/plugin-transform-private-property-in-object', { loose: true }],
              ['@babel/plugin-transform-private-methods', { loose: true }],
              [
                'module:react-native-dotenv',
                {
                  moduleName: '@env',
                  path: '.env',
                  allowUndefined: true,
                },
              ],
            ],
            cacheDirectory: true,
          },
        },
      },
      {
        // Gestion des modules ESM
        test: /\.m?js$/,
        resolve: {
          fullySpecified: false,
        },
        type: 'javascript/auto',
      },
      {
        // Gestion des CSS
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        // Gestion des images avec optimisation
        test: /\.(png|jpe?g|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'assets/images/[name][ext]',
        },
        use: [
          {
            loader: 'image-webpack-loader',
            options: {
              mozjpeg: { progressive: true, quality: 65 },
              optipng: { enabled: false },
              pngquant: { quality: [0.65, 0.9], speed: 4 },
              gifsicle: { interlaced: false },
            },
          },
        ],
      },
      {
        // Gestion des SVG
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      },
    ],
  },
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
      'react-native-reanimated': false,
      'react-native-phone-number-input': false,
      'react-native-maps': false,
      '@react-native-community/geolocation': path.resolve(__dirname, 'src/shims/geolocation.web.js'), // Shim pour géolocalisation
      'react-native-google-places-autocomplete': false,
      'react-native-autocomplete-input': false,
      'react-native-vector-icons': 'react-native-vector-icons/dist',
      'react-native-image-picker': false,
      'react-native-image-crop-picker': false,
      'react-native-fs': 'react-native-fs',
       // 🇫🇷 Force l'utilisation de React du frontendweb lors de l'import des assets du frontendmobile.
      // 🇬🇧 Forces React from the webfrontend when importing assets from the mobilefrontend.
      react: path.resolve(__dirname, 'node_modules/react'),
    },
    extensions: ['.web.js', '.js', '.jsx', '.ts', '.tsx'],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.join(__dirname, 'public/index.html'),
    }),
    new ForkTsCheckerWebpackPlugin(), // Type-checking parallèle
    new BundleAnalyzerPlugin({
      analyzerMode: 'static', // Génère report.html
      openAnalyzer: false,
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
      publicPath: '/',
    },
    compress: true,
    port: 8080,
    historyApiFallback: true,
    proxy: {
      '/api/places': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
    hot: true, // Active HMR pour des rechargements rapides
    liveReload: false,
  },
  optimization: {
    splitChunks: {
      chunks: 'all', // Réduit la taille du bundle
    },
  },
};