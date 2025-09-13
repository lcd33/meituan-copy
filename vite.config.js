import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'

import vue from '@vitejs/plugin-vue'

// vant相关插件
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { VantResolver } from '@vant/auto-import-resolver';

import vueDevTools from 'vite-plugin-vue-devtools'

import postcssPxtorem from 'postcss-pxtorem'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // vueDevTools(),
    AutoImport({ resolvers: [VantResolver()] }),
    Components({ resolvers: [VantResolver()] }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // postcss配置
  css: {
    postcss: {
      plugins: [
        postcssPxtorem({
          rootValue: 37.5, //设计稿宽度的1/10
          propList: ['*'], //所有属性都转换
          //排除node_modules文件夹
        })
      ]
    }
  }
})
