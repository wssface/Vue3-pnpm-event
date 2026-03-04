<script setup>
import { ref, defineExpose, defineEmits } from 'vue'
import ChannelSelect from './ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { baseURL } from '@/utils/request'
import { artPublishArticalService, artGetArticalService, artEditArticalService } from '@/api/article'
import { imageUrlToFile } from '@/utils/tools'
const dialog = ref(false)
const manageDrawRef = ref()
const editorRef = ref()
const rules = {
  title: [{ required: true, message: '请输入文章标题', trigger: 'change' }, {}],
  cate_id: [{ required: true, message: '请选择文章分类', trigger: 'change' }],
  content: [{ required: true, message: '请输入文章内容', trigger: 'change' }],
  cover_img: [{ required: true, message: '请上传文章封面', trigger: 'change' }]
}
const loading = ref(false)
const imgUrl = ref('')
const defaultForm = {
  title: '',
  cate_id: '',
  content: '',
  cover_img: '',
  state: ''
}
const manageForm = ref({
  ...defaultForm
})

const updateData = (data) => {
  dialog.value = true
  if (data.id) {
    manageForm.value = data
    getArticInfo(data.id)
  } else {
    manageForm.value = { ...defaultForm }
    if (manageDrawRef.value) {
      manageDrawRef.value.resetFields()
    }
    imgUrl.value = ''
    if (editorRef.value) {
      editorRef.value.setContents('') // 清空富文本编辑器内容
    }
  }
}

const getArticInfo = async (id) => {
  await artGetArticalService(id)
    .then((res) => {
      manageForm.value = res.data.data
      imgUrl.value = baseURL + manageForm.value.cover_img
      //注意：提交给后台需要的数据格式是file对象格式，将网络图片地址转换成file对象
      imageUrlToFile(imgUrl.value, manageForm.value.cover_img).then((file) => {
        manageForm.value.cover_img = file
        console.log(file)
      })
    })
    .catch(() => {
      ElMessage.error('获取文章详情失败')
    })
}

const changeAvatar = (file) => {
  if (!file.raw) {
    return
  }
  // 使用URL.createObjectURL方法创建一个指向选定文件的临时URL
  // 并将其赋值给imgUrl.value，用于预览上传的图片文件
  imgUrl.value = URL.createObjectURL(file.raw)
  manageForm.value.cover_img = file.raw
}

const emit = defineEmits(['success'])
const onPublish = async (state) => {
  manageDrawRef.value.validate().then(async () => {
    manageForm.value.state = state
    // 创建一个新的FormData对象，用于构建表单数据
    const fd = new FormData()
    console.log('formdata的结构', fd)
    for (const key in manageForm.value) {
      fd.append(key, manageForm.value[key])
    }
    console.log('fd的结构', fd)
    if (manageForm.value.id) {
      await artEditArticalService(fd)
        .then(() => {
          ElMessage.success('编辑成功')
          emit('success')
          dialog.value = false
        })
        .catch((res) => {
          ElMessage.error(res.data.message || '编辑失败')
        })
    } else {
      await artPublishArticalService(fd)
        .then(() => {
          ElMessage.success('发布成功')
          dialog.value = false
          emit('success', 1) // 触发父组件的 success 事件，并传递参数 1，表示添加成功
        })
        .catch(() => {
          ElMessage.error('发布失败')
        })
    }
  })
}

defineExpose({
  updateData
})
</script>

<template>
  <el-drawer
    size="50%"
    v-model="dialog"
    :title="manageForm.id ? '编辑文章' : '发布文章'"
    direction="rtl"
    class="demo-drawer"
  >
    <div class="demo-drawer__content">
      <el-form :model="manageForm" :rules="rules" ref="manageDrawRef" label-width="80px">
        <el-form-item label="文章标题" prop="title">
          <el-input v-model="manageForm.title" autocomplete="off" />
        </el-form-item>
        <el-form-item label="文章分类" prop="cate_id">
          <channel-select width="100%" v-model="manageForm.cate_id"></channel-select>
        </el-form-item>
        <!--此处做本地预览图片，无需提交上传
        使用URL.createObjectURL()方法创建一个指向上传文件的URL，并将其赋值给manageForm.cover_img，这样就可以在页面上预览上传的图片了
        -->
        <el-form-item label="文章封面" prop="cover_img">
          <el-upload class="avatar-uploader" :on-change="changeAvatar" :show-file-list="false" :auto-upload="false">
            <img v-if="imgUrl" :src="imgUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="文章内容" prop="content">
          <div class="editor">
            <quill-editor
              ref="editorRef"
              content-type="html"
              v-model:content="manageForm.content"
              theme="snow"
              style="min-height: 300px"
            />
          </div>
        </el-form-item>
      </el-form>
      <div class="demo-drawer__footer">
        <el-button type="primary" :loading="loading" @click="onPublish('已发布')">
          {{ loading ? '发布中 ...' : '发布' }}
        </el-button>
        <el-button @click="onPublish('草稿')">草稿</el-button>
      </div>
    </div>
  </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  width: 200px;
  height: 200px;
  display: flex;
  justify-content: center;
  border: 1px solid #ccc;
  color: #ccc;
  cursor: pointer;
  .avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 1px solid #ccc;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #ccc;
  }
}
.avatar-uploader:hover {
  border-color: #409eff;
  color: #409eff;
}
.editor {
  width: 100%;
}
.demo-drawer__footer {
  margin-left: 80px;
}
</style>
