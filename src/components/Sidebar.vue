<template>
    <el-aside>
     <el-menu
        default-active="2"
        class="el-menu-vertical-demo"
 
      >
        <el-menu-item v-for="item in router.options.routes[0].children" :key="item.path">
          <el-icon><component :is="item.meta.icon" /></el-icon>
          <span>{{item.meta.title}}</span>
        </el-menu-item>
      </el-menu>
      </el-aside>
</template>

<script setup>
import {useRouter} from 'vue-router'
const router = useRouter()
</script>
<style scoped>
    .sidebar {
        height: 100vh;
    }
</style>
