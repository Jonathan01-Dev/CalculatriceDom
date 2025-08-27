module.exports = {
  all: true,
  include: [
    'src/**/*.js',
    'src/**/*.jsx',
    'src/**/*.ts',
    'src/**/*.tsx'
  ],
  exclude: [
    'cypress/**',
    'coverage/**',
    'vite.config.js',
    'nyc.config.js',
    'node_modules/**'
  ],
  reporter: [
    'html',
    'text',
    'text-summary'
  ],
  reportDir: 'coverage',
  sourceMap: true,
  instrument: true
};
