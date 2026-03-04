import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'
const baseURL = 'http://big-event-vue-api-t.itheima.net'

const instance = axios.create({
  baseURL,
  timeout: 5000
})

// 添加请求拦截器
/**
 * 请求拦截器的配置
 * 在发送请求前统一处理token，确保请求携带认证信息
 */
instance.interceptors.request.use(
  function (config) {
    // 在发送请求之前做些什么
    const userStore = useUserStore() // 获取用户状态管理store
    if (userStore.token) {
      // 检查是否存在token
      config.headers.Authorization = userStore.token // 将token添加到请求头中
    }
    return config // 返回修改后的配置
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error) // 请求错误时拒绝Promise
  }
)

// 添加响应拦截器
/**
 * 响应拦截器
 * 用于处理接口响应结果，包括成功和失败两种情况
 */
instance.interceptors.response.use(
  (res) => {
    // 判断响应状态码是否为0（成功）
    if (res.data.code === 0) {
      return res
    }
    // 显示错误信息，如果没有具体错误信息则显示默认提示
    ElMessage.error(res.data.message || '请求失败')
    return res
  },
  (err) => {
    // 处理401错误
    // 权限不足或者token过期=》拦截到登陆
    if (err.response.status === 401) {
      router.push('/login') // 跳转到登录页
    }
    // 显示错误信息，如果没有具体错误信息则显示默认提示
    ElMessage.error(err.response.data.message || '服务异常')
    return Promise.reject(err) // 返回错误信息，供后续处理
  }
)

export default instance
export { baseURL }
// 导出axios实例和baseURL
