import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import LoginPage from '@/views/LoginPage.vue'
import OrdersPage from '@/views/OrdersPage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/orders',
    component: OrdersPage
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
