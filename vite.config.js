// vite.config.js
import { defineConfig } from 'vite';
import IstanbulPlugin from 'vite-plugin-istanbul';

console.log('CYPRESS_COVERAGE:', process.env.CYPRESS_COVERAGE);

export default defineConfig({
    open: true,
    port: 3000,
    strictPort: true,
    plugins: [
      IstanbulPlugin({
        include: '*',
        exclude: ['node_modules', 'test/'],
        extension: ['.js', '.ts'],
        // Setting requireEnv to true, which is the default
        // prevents Cypress to find the code instrumented by Istanbul
        requireEnv: false,
        cypress: true
      }),
    ],
  });
  

/*export default defineConfig({
  server: {
    open: true,
    port: 3001,
    strictPort: true,
  },
  plugins: [
    istanbul({*/
   //   include: ['components/**/*.js', 'layouts/**/*.js', 'pages/**/*.js', 'main.js'],
   /*   extension: ['.js'],
      requireEnv: false,
      forceBuildInstrument: true
    })
  ]
});*/
