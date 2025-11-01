module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    // Plugin để đọc .env file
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
