import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import nprogress from 'nprogress'
import 'nprogress/nprogress.css' // 引入 nprogress 样式文件
import './assets/main.css' // 引入全局样式重置

// 配置 NProgress
nprogress.configure({
  showSpinner: false,
  easing: "ease",
  speed: 500,
});

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
