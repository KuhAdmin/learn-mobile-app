// Expo Go shows the app's `name` on its loading screen (it never shows the native splash).
// There, show "Learn English". Builds keep app.json's "English Grammar", the label under the installed icon.
// All other configuration lives in app.json.
module.exports = ({ config }) => {
  const devServer = process.argv.slice(2).includes('start'); // `expo start` / `npm start` (Expo Go, dev server)
  return devServer ? { ...config, name: 'Learn English' } : config;
};
