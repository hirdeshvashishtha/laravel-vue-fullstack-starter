import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import TasksPage from './TasksPage.vue'
import '../css/app.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: TasksPage }],
})

createApp(App).use(createPinia()).use(router).mount('#app')
