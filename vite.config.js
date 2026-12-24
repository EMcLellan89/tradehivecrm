const { resolve } = require('node:path')

module.exports = {
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        roofing: resolve(__dirname, 'roofing.html'),
        plumbing: resolve(__dirname, 'plumbing.html'),
        hvac: resolve(__dirname, 'hvac.html'),
      },
    },
  },
}
