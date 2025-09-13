import { createApp } from 'vue'

import './style/base.css'
// 引入amfe-flexible
import 'amfe-flexible'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import '@/api/mock'

import TabbarHeader from './components/TabbarHeader.vue'

const app = createApp(App)

app.component('TabbarHeader', TabbarHeader)
app.use(router)
app.use(pinia)
app.mount('#app')