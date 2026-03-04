import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(persist)
export default pinia
// import { useUserStore } from '@/store/modules/user'

// export { useUserStore }
// 导出 @/store/modules/user 模块中的所有导出内容
// 这是一个 ES6 模块导出语法，表示将 user 模块中所有导出的成员（变量、函数、类等）
// 全部导入到当前模块，然后再全部重新导出出去
export * from '@/stores/modules/user'
