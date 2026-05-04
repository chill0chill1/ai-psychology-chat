<template>
    <div>
        <PageHead title="知识文章">
            <template #buttons>
                <el-button type="primary">新增</el-button>
                <el-button type="primary">编辑</el-button>
            </template>
            </PageHead>
        <TableSearch :formItem="formItem" @search="handleSearch"/> 
    </div>
</template>
<script setup>
import { onMounted,ref,reactive } from 'vue'
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { CategoryTree,articlePage } from '@/api/admin'
const formItem = [
    {
        comp:'input',
        label:'文章标题',
        prop:'title',
        placeholder:'请输入文章标题'
    }
    ,
    {
        comp:'select',
        label:'分类',
        prop:'category',
        placeholder:'请选择分类',
    },
    {
        comp:'select',
        label:'状态',
        prop:'status',
        placeholder:'请输入文章内容',
        options:[{
            label:'草稿',
            value:'0'
        },{
            label:'已发布',
            value:'1'
        },{
            label:'已下线',
            value:'2'
        }
    ]
    }
]
const handleSearch = (formData) => {
    console.log(formData,'查询数据')
}
// 分类映射
const categoryMap = reactive({}) // 只改这里：[] 改成 {}
// 分类列表
const categories = ref([])
onMounted(async () => {
  const data = await CategoryTree()
  categories.value = data.map(item => {
    categoryMap[item.id] = item.categoryName
    return {
      label: item.categoryName,
      value: item.id
    }
  })
  formItem[1].options = categories.value
})
</script>
