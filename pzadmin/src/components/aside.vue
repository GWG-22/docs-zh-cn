<template>
        <el-menu
        :style="{ width: !isCollapse ? '230px' : '64px'}"
        active-text-color="#ffd04b"
        background-color="#545c64"
        class="aside-container"
        default-active="2"
        text-color="#fff"
        @open="handleOpen"
        @close="handleClose"
        :collapse="isCollapse"
      >
      <p class="logo-lg">
        {{ isCollapse ? 'DIDI' : 'DIDI Peizhen' }}
      </p>
        <TreeMenu :index="1" :menuData="menuData" />
      </el-menu>
</template>

<script setup>
    import { Location, Menu as IconMenu, Document, Setting } from '@element-plus/icons-vue'
    import TreeMenu from './treeMenu.vue'
    import { useRouter } from 'vue-router'
    import { reactive ,computed} from 'vue'
    import { useStore } from 'vuex'


    const router = useRouter()
    const menuData = reactive(router.options.routes[0].children)  
    console.log(router,'router')
    const store = useStore()
    const isCollapse = computed(() => store.state.menu?.isCollapse ?? false)

    const handleOpen = () =>{}
    const handleClose = () =>{}
</script>

<style lang ="less">
.aside-container {
    height: 100%;
    .logo-lg {
      font-size: 20px;
      text-align: center;
      height: 50px;
      line-height: 50px;
      color: #fff;
    }
}
</style>

