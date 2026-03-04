<script setup>
import { ref, defineExpose, defineEmits } from 'vue'
import { artAddChannelService, artEditChannelService } from '@/api/article'
const dialogVisible = ref(false)
const dialogForm = ref()
const emit = defineEmits(['updateList'])
const rowData = ref({
  cate_name: '',
  cate_alias: ''
})
const updateData = (row) => {
  dialogVisible.value = true
  // 将当前行数据赋值给 rowData，使用展开运算符创建新对象，避免直接引用
  rowData.value = { ...row }
}

const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'change' },
    {
      pattern: /^\S[a-zA-Z0-9_]{1,9}$/,
      message: '请输入1-10个非空格字符，且只能包含字母、数字和下划线',
      trigger: 'blur'
    }
  ],
  cate_alias: [
    { required: true, message: '请输入分类别称', trigger: 'change' },
    {
      pattern: /^\S[a-zA-Z0-9_]{1,9}$/,
      message: '请输入1-10个非空格字符，且只能包含字母、数字和下划线',
      trigger: 'blur'
    }
  ]
}

const onSumbit = async () => {
  await dialogForm.value
    .validate()
    .then(async () => {
      // 验证成功后的逻辑
      if (rowData.value.id) {
        await artEditChannelService(rowData.value)
        ElMessage.success('编辑成功')
      } else {
        await artAddChannelService(rowData.value)
        ElMessage.success('添加成功')
      }
      resetForm()
      dialogVisible.value = false

      emit('updateList')
    })
    .catch((error) => {
      // 验证失败后的逻辑
      console.log('验证失败', error)
    })
}

const resetForm = () => {
  if (!dialogForm.value) return
  dialogForm.value.resetFields()
}
const cancel = () => {
  resetForm()
  dialogVisible.value = false
}
// 使用defineExpose暴露组件中的方法或属性
// 这样在父组件中通过ref引用时可以直接访问这些暴露的方法或属性
defineExpose({
  // 暴露名为open的方法，父组件可以通过ref直接调用此方法
  updateData
})
</script>
<template>
  <el-dialog v-model="dialogVisible" :title="rowData.id ? '编辑分类' : '添加分类'" width="500">
    <el-form ref="dialogForm" :model="rowData" :rules="rules" label-width="auto" style="max-width: 600px">
      <el-form-item label="分类名称" prop="cate_name" placeholder="请输入分类名称">
        <el-input v-model="rowData.cate_name" />
      </el-form-item>
      <el-form-item label="分类别称" prop="cate_alias" placeholder="请输入分类别称">
        <el-input v-model="rowData.cate_alias" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="onSumbit"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
