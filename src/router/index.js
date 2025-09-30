import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'Home',
      component:()=>import('@/views/Home.vue')
    },
    {
      path:'/log',
      name:'Log',
      component:()=>import('@/views/log/index.vue')
    },
    {
      path:'/blog',
      name:'Blog',
      component:()=>import('@/views/blog/index.vue')
    },
    {
      path:'/about',
      name:'About',
      component:()=>import('@/views/about/index.vue')
    }
  ],
})

export default router
