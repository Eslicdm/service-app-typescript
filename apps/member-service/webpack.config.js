/* eslint-disable @typescript-eslint/no-var-requires */
const nodeExternals = require('webpack-node-externals');

module.exports = function (options) {
  return {
    ...options,
    externals: [
      nodeExternals({
        // Bundle this module because it's not being found at runtime.
        allowlist: ['@nestjs/config'],
      }),
    ],
  };
};