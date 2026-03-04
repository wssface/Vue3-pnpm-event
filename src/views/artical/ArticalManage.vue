<script setup>
import { ref, onMounted } from 'vue'
import { artGetListService } from '@/api/article'
import ChannelSelect from './components/ChannelSelect.vue'
import { formatTime } from '@/utils/tools'
import ManageIndraw from './components/ManageIndraw.vue'
import { Edit, Delete } from '@element-plus/icons-vue'

// 导入 Element Plus 的中文语言包
// 这里从 'element-plus/es/locale/lang/zh-cn' 路径导入中文语言配置
import zhCn from 'element-plus/es/locale/lang/zh-cn'
const artmanageRef = ref()
const searchForm = ref({
  cate_id: '',
  state: ''
})
const params = ref({
  pagenum: 1,
  pagesize: 10
})
const searchRef = ref()
const loading = ref(false)
const size = ref('default')
const manageList = ref([])
const total = ref(0)
/**
 * 执行搜索操作
 * 调用获取列表服务方法
 */
const onSearch = () => {
  params.value.pagesize = 1
  getListService()
}
/**
 * 重置搜索条件并重新获取列表
 * 1. 重置搜索表单的所有字段
 * 2. 重新调用获取列表服务方法以刷新数据
 */
const restSearch = () => {
  params.value.pagenum = 1
  searchRef.value.resetFields() // 重置搜索表单字段
  searchForm.value = {
    cate_id: '',
    state: ''
  }
  getListService() // 获取最新列表数据
}

/**
 * 获取文章列表
 *
 **/
const getListService = async () => {
  loading.value = true
  await artGetListService({
    pagenum: params.value.pagenum,
    pagesize: params.value.pagesize,
    ...searchForm.value
  })
    .then((res) => {
      console.log(res)
      manageList.value = res.data.data
      total.value = res.data.total
    })
    .finally(() => {
      loading.value = false
    })
}

onMounted(() => {
  getListService()
})

const handleSizeChange = (val) => {
  params.value.pagesize = 1
  params.value.pagesize = val
  getListService()
}
const handleCurrentChange = (val) => {
  params.value.pagenum = val
  getListService()
}

const publishArt = () => {
  artmanageRef.value.updateData({})
}

const handleEdit = (index, row) => {
  artmanageRef.value.updateData(row)
}

const onSuccess = (type) => {
  if (type === 1) {
    params.value.pagenum = Math.ceil((total.value + 1) / params.value.pagesize) // 计算总页数,向上取整
    getListService()
  } else {
    getListService()
  }
}
</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" size="normal" @click="publishArt">发布文章</el-button>
    </template>
    <el-form ref="searchRef" :model="searchForm" label-width="auto" :inline="true" class="search-box">
      <el-form-item label="文章分类" style="width: 200px">
        <Channel-select v-model="searchForm.cate_id" />
      </el-form-item>
      <el-form-item label="发布状态" style="width: 200px">
        <el-select v-model="searchForm.state" placeholder="请选择">
          <el-option label="已发布" value="已发布" />
          <el-option label="草稿" value="草稿" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onSearch">搜索</el-button>
        <el-button @click="restSearch">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="manageList" style="width: 100%" v-loading="loading">
      <el-table-column prop="title" label="文章标题">
        <template #default="scope">
          <div class="tit">{{ scope.row.title }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="cate_name" label="分类" />
      <el-table-column prop="pub_date" label="发布时间">
        <!-- 默认插槽模板，使用作用域插槽接收scope参数 -->
        <template #default="scope">
          <!-- 调用formatTime方法格式化scope.row.pub_date的值 -->
          {{ formatTime(scope.row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column prop="state" label="状态" />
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
    <el-config-provider :locale="zhCn">
      <el-pagination
        v-model:current-page="params.pagenum"
        v-model:page-size="params.pagesize"
        :page-sizes="[3, 5, 10]"
        :size="size"
        :background="true"
        layout="jumper,total, sizes, prev, pager, next"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px; justify-content: flex-end"
      />
    </el-config-provider>
  </page-container>
  <ManageIndraw ref="artmanageRef" @success="onSuccess"></ManageIndraw>
</template>

<style lang="scss" scoped>
.tit {
  width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #409eff;
}
</style>
