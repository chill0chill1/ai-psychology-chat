<template>
      <div class="backend-layout">
        <el-container class="main-container">
        <!-- 将Sidebar组件渲染到el-aside中，写在其他文件Sidebar.vue。Vue 组件 -->
        <Sidebar /> 
        <el-container>
        <el-header>
        <!-- 将Navbar组件渲染到el-header中，写在其他文件Navbar.vue。Vue 组件 -->
        <Navbar />
        </el-header>
        <el-main class="main-content">
        <!-- <router-view> = 内容显示的坑位 / 内容窗口 -->
        <router-view class="content-container"></router-view>
        </el-main>
      </el-container>
     </el-container>
  </div>
</template>
<script setup>
import Sidebar from './Sidebar.vue'
import Navbar from './Navbar.vue'
</script>
<style lang="scss" scoped>
//div沾满全屏
.backend-layout {
  height: 100vh;
  .el-header{
    height: 74px !important;
  }
  .main-container{
    height: 100%;
    // 内容区域
    .content-container{
      padding: 20px;
      background-color: #fff;
      min-height: calc(100% - 74px);
    }
  }
}
</style>
