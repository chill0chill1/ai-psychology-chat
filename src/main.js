import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
//引入element plus
import ElementPlus from 'element-plus'
//引入 Element Plus 组件库的【全套样式文件】
import 'element-plus/dist/index.css'
//引入路由模块
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

//挂载element plus
// 1. 创建整个Vue项目的【根实例】
const app = createApp(App)
// 全局注册 Element Plus 图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
// 2. 安装/注册第三方插件（全局使用ElementPlus组件）
app.use(ElementPlus)
// 3. 挂载路由模块
app.use(router)
// 4. 把Vue项目挂载绑定到页面 id="app" 的标签上，正式运行
app.mount('#app')