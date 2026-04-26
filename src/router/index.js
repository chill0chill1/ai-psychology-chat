// 引入路由模块,路由配置页面
import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
//路由配置
const backendRouter = [
    {
        path: '/',
        component: BackendLayout
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes: backendRouter
})

export default router