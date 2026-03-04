import { dayjs } from 'element-plus'
import axios from 'axios'

// 格式化时间
export const formatTime = (time) => {
  return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
}

//将图片地址转换成file对象
export const imageUrlToFile = async (url, fileName) => {
  try {
    // 1. 使用 axios 下载图片
    const response = await axios.get(url, {
      responseType: 'blob' // 重要：指定响应类型为 blob
    })

    // 2. 创建 File 对象
    const file = new File([response.data], fileName, {
      type: response.data.type
    })

    return file
  } catch (error) {
    console.error('转换图片失败:', error)
    throw error
  }
}
