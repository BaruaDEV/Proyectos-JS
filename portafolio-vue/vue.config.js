const { defineConfig } = require('@vue/cli-service');
const path = require('path');

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: process.env.NODE_ENV === 'production' ? '/Proyectos-JS/' : '/',
  configureWebpack: {
    resolve: {
      alias: {
        // definimos alias para nuestra carpeta views
        '@views': path.resolve(__dirname, 'src/views'),
      },
    },
  },
});
