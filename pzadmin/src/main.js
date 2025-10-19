import { createApp } from 'vue'//创建vue应用实例
import './style.css'            //引用全局样式
import App from './App.vue'     // 引入根组件
import router from './router'   // 引入路由配置
import * as ElementPlusIconsVue from '@element-plus/icons-vue' // 引入所有图标
import store from './store'  // 引入 Vuex / Pinia 状态管理

const app = createApp(App) // 创建 Vue 应用实例
// 图标全局引入
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

//路由挂载
app.use(router)
//store挂载
app.use(store)
app.mount('#app')
