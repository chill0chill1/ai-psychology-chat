<template>
    <el-aside :width="isCollapse ? '64px' : '264px'">
        <el-menu 
        :collapse="isCollapse"
        :collapse-transition="false"
        default-active="2" class="menu-style">
            <div class="brand">
                <el-image style="width: 50px; height: 50px; margin-right: 10px;" :src="iconUrl" alt="logo" fit="contain" />
                <div v-show="!isCollapse" class="info-card">
                    <h1 class="brand-title">心理健康AI助手</h1>
                    <p class="brand-subtitle">管理后台</p>
                </div>
            </div>
            <el-menu-item 
                v-for="item in router.options.routes[0].children" 
                :key="item.path"
                :index="item.path"
                @click="selectMenu(item.path)"
            >
                <el-icon><component :is="getIcon(item.meta.icon)" /></el-icon>
                <span>{{ item.meta.title }}</span>
            </el-menu-item>
        </el-menu>
    </el-aside>
</template>

<script setup>
import {  computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { PieChart, Message, User, Document } from '@element-plus/icons-vue'
const router = useRouter()
const iconUrl = new URL('../images/robot.png', import.meta.url).href
const iconMap = {
    PieChart: PieChart,
    ChatLineSquare: Document,
    Message: Message,
    User: User
}
const getIcon = (iconName) => {
    return iconMap[iconName] || Document
}
const isCollapse = computed(() => useAdminStore().isCollapse)
const selectMenu = (key) => {
    router.push(`/back/${key}`)
}
</script>

<style lang="scss">
.menu-style {
    height: 100%;
    .brand {
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #fff;
        padding: 10px;
        border-bottom: 1px solid #e5e7eb;
        .info-card {
            .brand-title {
                font-size: 20px;
                font-weight: bold;
                margin-bottom: 5px;
                color: #1f2937;
            }
            .brand-subtitle {
                font-size: 14px;
                color: #6b7280;
            }
        }
    }
}
</style>
