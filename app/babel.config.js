module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      'nativewind/babel',             // 👈 add this
      'react-native-reanimated/plugin', // 👈 always last
    ]
  };
};