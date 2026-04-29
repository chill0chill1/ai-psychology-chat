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
        <!-- <router-view> = 内容显示的坑位 / 内容窗口 -->
        <router-view></router-view>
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
  .main-container{
    height: 100%;
  }
}
</style>
