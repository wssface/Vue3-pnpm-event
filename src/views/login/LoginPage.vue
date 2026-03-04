<script setup>
// 导入Vue相关功能
import { ref, watch } from 'vue'
// 导入Element Plus图标
import { User, Lock, Back, Right } from '@element-plus/icons-vue'
// 导入用户相关的API服务
import { userRegisterService, userLoginService } from '@/api/user'
// 导入用户状态管理
import { useUserStore } from '@/stores'
// 导入Vue Router
import { useRouter } from 'vue-router'

// 定义响应式状态
const checked1 = ref(true) // 记住我复选框状态
const isRegister = ref(false) // 是否为注册模式的标志
const forms = ref() // 表单引用
const userStore = useUserStore() // 用户状态管理实例
const router = useRouter() // 路由实例
// 切换注册/登录模式
const backReg = () => {
  isRegister.value = !isRegister.value
}
// 表单数据模型
const formModel = ref({
  username: '', // 用户名
  password: '', // 密码
  repassword: '' // 确认密码
})
// 表单验证规则
const rules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '长度在 3 到 10 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^\S{6,15}$/, message: '密码必须是6-15位非空字符', trigger: 'blur' }
  ],
  repassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入密码不一致!'))
        } else {
          callback()
        }
      }
    }
  ]
})

const submitForm = async () => {
  await forms.value.validate()
  if (isRegister.value) {
    const res = await userLoginService(formModel.value)
    if (res.data.code === 0) {
      userStore.setToken(res.data.token)
      ElMessage({
        message: '登陆成功',
        type: 'success',
        placement: 'top'
      })
      router.push('/')
    }
  } else {
    //注册
    const res = await userRegisterService(formModel.value)
    if (res.data.code === 0) {
      ElMessage({
        message: '注册成功',
        type: 'success',
        placement: 'top'
      })
      isRegister.value = true
    }
  }
}

watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    repassword: ''
  }
})
</script>

<template>
  <el-row class="login-box">
    <el-col :span="12" class="bg">
      <div class="bg-box"></div>
    </el-col>
    <el-col :span="6" :offset="3" class="form-box">
      <el-form ref="forms" :model="formModel" :rules="rules" label-width="auto" style="max-width: 600px">
        <el-form-item>
          <span class="tit">{{ isRegister ? '登陆' : '注册' }}</span>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            class="responsive-input"
            placeholder="请输入用户名"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            style="width: 240px"
            type="password"
            placeholder="请输入密码"
            show-password
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item v-if="!isRegister" prop="repassword">
          <el-input
            v-model="formModel.repassword"
            style="width: 240px"
            type="password"
            placeholder="请再次输入密码"
            show-password
            :prefix-icon="Lock"
          />
        </el-form-item>
        <el-form-item class="remember-pasw" v-if="isRegister">
          <el-col :span="12">
            <el-checkbox v-model="checked1" label="记住我" size="large" />
          </el-col>
          <el-col :span="12">
            <span class="right-txt">忘记密码？</span>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button class="btn-box" type="primary" size="large" @click="submitForm()">{{
            isRegister ? '登陆' : '注册'
          }}</el-button>
        </el-form-item>
        <el-form-item @click="backReg">
          <div v-if="isRegister">
            注册 <el-icon><Right /></el-icon>
          </div>
          <div v-else>
            <el-icon><Back /></el-icon> 返回
          </div>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-box {
  height: 100%;
  position: absolute;
  width: 100%;
  .bg-box {
    width: 100%;
    height: 100%;
    background: url('../../assets/images/bg.png') repeat;
    background-size: cover;
    background-position: center;
  }
  .form-box {
    display: flex;
    justify-content: center;
    align-items: center;
    .tit {
      font-size: 30px;
      font-weight: 700;
    }
    .btn-box {
      width: 100%;
    }
    .remember-pasw {
      span {
        font-size: 14px;
        color: #409eff;
        float: right;
      }
    }
  }
}
</style>
