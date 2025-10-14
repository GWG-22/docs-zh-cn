<template>
    <template v-for="(item,index) in props.menuData" :key="props.index + '-' + item.meta.id">
        <el-menu-item 
            v-if=" !item.children || item.children.length == 0" 
            :index="props.index+'-'+item.meta.id"
            @click="handleClick(item)"
            >
            <el-icon size="20">
                <component 
                    :is="item.meta.icon"
                />
            <!-- <el-icon><setting /></el-icon>
            <span>Navigator Four</span> -->
            </el-icon>
            <span>{{item.meta.name}}</span>
        </el-menu-item>

        <el-sub-menu v-else :index="props.index+'-'+item.meta.id">
            <template #title>
                <el-icon size="20">
                    <component :is="item.meta.icon" />
                </el-icon>
                <span>{{item.meta.name}}</span>
            </template>
            <!--  递归渲染子菜单 -->
            <TreeMenu
                :index="props.index + '-' + item.meta.id"
                :menuData="item.children"
            />
        </el-sub-menu>
    </template>
</template>
<script setup>
import {useRouter} from 'vue-router'
import TreeMenu from './treeMenu.vue'
import { useStore } from 'vuex'


// 点击菜单跳转
// const handleClick = (item) => {
//   if (item.path) {
//     router.push(item.path)
//   }
// }
const store = useStore();
const router = useRouter()

const props = defineProps(['menuData','index'])
//创建router实例
//点击菜单
const handleClick =(item,active) =>{
    store.commit("addMenu",item.path)
    store.commit("updateMenuActive",active)
    store.commit('addMenu',item.meta)
    router.push(item.meta.path);
};
</script>
<style scoped>

</style>