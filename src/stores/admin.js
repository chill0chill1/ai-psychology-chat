import { defineStore } from 'pinia'
import { ref } from 'vue'

// 控制侧边栏折叠/展开的仓库
export const useAdminStore = defineStore('admin', () => {
  // 定义状态：false = 展开，true = 折叠
  const isCollapse = ref(false)

  // 定义方法：切换状态
  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }

  // 把状态和方法返回，外面才能用
  return {
    isCollapse,
    toggleCollapse
  }
})

// export default useAdminStore