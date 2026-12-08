const appJson = require('./app.json');

module.exports = ({ config }) => {
  const baseConfig = config ?? appJson.expo;

  if (process.env.EXPO_NO_EAS_CODESIGN === '1') {
    const extra = { ...(baseConfig.extra || {}) };
    delete extra.eas;
    return {
      ...baseConfig,
      extra,
    };
  }

  return baseConfig;
};
