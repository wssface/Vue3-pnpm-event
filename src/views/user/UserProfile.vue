<script setup>
import { ref } from 'vue'
const formInfo = ref()
const formModel = ref({
  name: '',
  password: '',
  email: ''
})
const rules = {
  name: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }]
}
</script>

<template>
  <div>
    <div class="top">基本资料</div>
    <el-form ref="formInfo" :model="formModel" :rules="rules" label-width="auto" style="max-width: 600px">
      <el-form-item label="登陆名称" prop="name">
        <el-input disabled v-model="formModel.name" />
      </el-form-item>
      <el-form-item label="用户密码" prop="password">
        <el-input v-model="formModel.password" />
      </el-form-item>
      <el-form-item label="用户邮箱">
        <el-input v-model="formModel.email" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">提交修改</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<style></style>
