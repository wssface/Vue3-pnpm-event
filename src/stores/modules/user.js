import { ref } from 'vue'
import { defineStore } from 'pinia'
import { userGeInfoService } from '@/api/user'

export const useUserStore = defineStore(
  'big-user',
  () => {
    const token = ref('')

    const setToken = (newToken) => {
      token.value = newToken
    }

    const removeToken = () => {
      token.value = ''
    }

    const user = ref({})
    const getUser = async () => {
      const {
        data: { data }
      } = await userGeInfoService()
      user.value = data
    }
    const setUser = (newUser) => {
      user.value = newUser
    }
    return { token, setToken, removeToken, user, getUser, setUser }
  },
  {
    persist: true
  }
)
