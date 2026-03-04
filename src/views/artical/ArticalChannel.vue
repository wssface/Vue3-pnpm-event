<script setup>
import { artGetChannelService, artDelChannelService } from '@/api/article'
import { onMounted, ref } from 'vue'
import ChannelAdd from './components/ChannelAdd.vue'
import { Edit, Delete } from '@element-plus/icons-vue'
const channelList = ref([])
const loading = ref(false)
const chaildRef = ref()
onMounted(() => {
  getChannelList()
})

const getChannelList = async () => {
  loading.value = true
  await artGetChannelService()
    .then((res) => {
      channelList.value = res.data.data
    })
    .finally(() => {
      loading.value = false
    })
}
const handleEdit = (index, row) => {
  chaildRef.value.updateData(row)
}
const handleDelete = (index, row) => {
  console.log(index, row)
  ElMessageBox.confirm('是否确认删除该分类?', '提示', {
    confirmButtonText: 'OK',
    cancelButtonText: 'Cancel',
    type: 'warning'
  })
    .then(async () => {
      await artDelChannelService(row.id)
      ElMessage.success('删除成功')
      getChannelList()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '已取消'
      })
    })
}
const onAdd = () => {
  chaildRef.value.updateData({})
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" size="normal" @click="onAdd">添加分类</el-button>
    </template>
    <el-table :data="channelList" style="width: 100%" v-loading="loading">
      <el-table-column type="index" width="70" label="序号" />
      <el-table-column prop="cate_name" label="分类名称" />
      <el-table-column prop="cate_alias" label="分类别称" />
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button type="primary" :icon="Edit" circle @click="handleEdit(scope.$index, scope.row)" />
          <el-button type="danger" :icon="Delete" circle @click="handleDelete(scope.$index, scope.row)" />
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="暂无数据"></el-empty>
      </template>
    </el-table>
  </page-container>
  <channel-add ref="chaildRef" @updateList="getChannelList"></channel-add>
</template>

<style lang="scss" scoped></style>
