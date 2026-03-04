<script setup>
import { ref, defineEmits } from 'vue'
import { artGetChannelService } from '@/api/article'
const channellist = ref([]) // 文章分类列表
const loading = ref(false) // 加载状态
defineProps({
  // 定义组件接收的 props
  modelValue: [Number, String],
  width: {
    type: String,
    default: '100%'
  }
})
const emit = defineEmits(['update:modelValue']) // 定义组件发出的事件
/**
 * 获取文章分类列表
 * */
const getChannelList = async () => {
  loading.value = true
  await artGetChannelService()
    .then((res) => {
      channellist.value = res.data.data
    })
    .finally(() => {
      loading.value = false
    })
}

getChannelList()
</script>

<template>
  <el-select
    :style="{ width }"
    :modelValue="modelValue"
    placeholder="请选择"
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <el-option v-for="item in channellist" :key="item.id" :label="item.cate_name" :value="item.id" />
  </el-select>
</template>
