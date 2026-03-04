import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'

const router = createRouter({
  // 使用 createWebHistory 创建基于 history 模式的路由,还有createWebHashHistory模式，后者地址栏带#，前者需要后端配置
  // 该模式利用浏览器的历史记录 API 来实现前端路由
  // import.meta.env.BASE_URL 是基础 URL，通常在部署时设置，就是vite.config.js中的base
  // 在生产环境中，这通常是应用的根路径
  //history: createWebHistory('jd'), 在地址栏都会带上/jd/
  history: createWebHistory(import.meta.env.BASE_URL), // 配置路由的历史记录模式
  routes: [
    { path: '/login', component: () => import('@/views/Login/LoginPage.vue') },
    {
      path: '/',
      component: () => import('@/views/layout/LayoutContainer.vue'),
      redirect: '/artical/channel',
      children: [
        {
          path: '/artical/manage',
          component: () => import('@/views/artical/ArticalManage.vue')
        },
        {
          path: '/artical/channel',
          component: () => import('@/views/artical/ArticalChannel.vue')
        },
        {
          path: '/user/profile',
          component: () => import('@/views/user/UserProfile.vue')
        },
        {
          path: '/user/avatar',
          component: () => import('@/views/user/UserAvatar.vue')
        },
        {
          path: '/user/password',
          component: () => import('@/views/user/UserPassword.vue')
        }
      ]
    }
  ]
})

// 导航守卫
// 默认放行，不再使用next
// 返回值决定是否放行
// 返回值：
// 1、undefined或者true，放行
// 2、false 拦截回form的地址页面
// 3、具体路径或路径对象，拦截到对应地址
router.beforeEach(async (to) => {
  const userStore = useUserStore() // 获取用户状态管理store
  if (to.path !== '/login' && !userStore.token) {
    // 如果目标路径不是登录页且没有token
    return '/login' // 跳转到登录页
  }
})

export default router
