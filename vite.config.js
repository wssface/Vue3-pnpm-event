import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vitejs.dev/config/
/**
 * Vite项目配置文件
 * 使用defineConfig函数定义项目配置，提供类型提示
 */
export default defineConfig({
  // 插件配置，这里使用vue()插件来支持Vue.js开发
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue'],
      resolvers: [ElementPlusResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver()]
    })
  ],
  // 设置基础公共路径，默认为'/'
  // 在构建部署时，如果部署到非根目录，需要修改此值
  base: '/',
  // 配置路径别名，方便在项目中引入文件
  resolve: {
    alias: {
      // 将@符号映射到src目录路径
      // 使用fileURLToPath和URL处理路径，确保在不同环境下正确解析
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
