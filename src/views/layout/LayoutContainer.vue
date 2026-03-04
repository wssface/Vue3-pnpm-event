<script setup>
import { Document, Menu as IconMenu, CaretBottom } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
const avatar = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const userStore = useUserStore()
const router = useRouter()
onMounted(() => {
  userStore.getUser()
})

const handleCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm('是否确认退出登录?', '提示', {
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      type: 'warning'
    })
      .then(() => {
        userStore.removeToken()
        userStore.setUser({})
        router.push('/login')
      })
      .catch(() => {
        ElMessage({
          type: 'info',
          message: '已取消'
        })
      })
  } else {
    router.push(`/user/${command}`)
  }
}
</script>

<template>
  <div class="layout-container">
    <el-container>
      <el-aside class="nav-box">
        <el-header>
          <el-menu
            active-text-color="#ffd04b"
            background-color="#545c64"
            class="el-menu-vertical-demo"
            :default-active="$route.path"
            text-color="#fff"
            router
          >
            <el-menu-item index="/artical/channel">
              <el-icon><icon-menu /></el-icon>
              <span>文章分类</span>
            </el-menu-item>
            <el-menu-item index="/artical/manage">
              <el-icon><document /></el-icon>
              <span>文章管理</span>
            </el-menu-item>
            <!-- <el-sub-menu index="/user">
              <template #title>
                <el-icon><location /></el-icon>
                <span>个人中心</span>
              </template>
              <el-menu-item index="/user/profile">基本资料</el-menu-item>
              <el-menu-item index="/user/avatar">更换头像</el-menu-item>
              <el-menu-item index="/user/password">重置密码</el-menu-item>
            </el-sub-menu> -->
          </el-menu>
        </el-header>
      </el-aside>
      <el-container>
        <el-header class="top-box">
          <div class="top-left">用户：{{ userStore.user.username || userStore.user.nickname }}</div>

          <div class="top-right">
            <el-dropdown @command="handleCommand">
              <div class="right-top">
                <el-image :src="userStore.user.user_pic || avatar" fit="cover" />
                <el-icon style="color: gray"><CaretBottom /></el-icon>
              </div>
              <!-- <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><Location /></el-icon>
                    <span>基本资料</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="avatar">
                    <el-icon><Document /></el-icon>
                    <span>更换头像</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="password">
                    <el-icon><IconMenu /></el-icon>
                    <span>重置密码</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="logout">
                    <el-icon><IconMenu /></el-icon>
                    <span>退出登录</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template> -->
            </el-dropdown>
          </div>
        </el-header>
        <el-main>
          <router-view></router-view>
        </el-main>
        <el-footer style="text-align: center; line-height: 60px">2026@ created</el-footer>
      </el-container>
    </el-container>
  </div>
</template>
<style lang="scss">
.layout-container {
  width: 100%;
  height: 100%;
  position: absolute;
  bottom: 0;
  .el-container {
    height: 100%;
    .nav-box {
      width: 300px;
      height: 100%;
      background: #545c64;
      .el-header {
        padding: 0;
      }
      .el-menu {
        border-right: #545c64;
      }
    }
  }
  .top-box {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    .top-left {
      font-size: 16px;
    }
    .top-right {
      display: flex;
      align-items: center;
      .right-top {
        display: flex;
        align-items: center;
        cursor: pointer;
        .el-image {
          width: 40px;
          height: 40px;
          border-radius: 100%;
          margin-right: 10px;
          img {
            border-radius: 100%;
          }
        }
      }
    }
  }
}
</style>
