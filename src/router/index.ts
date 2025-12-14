import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import LoginPage from '@/views/LoginPage.vue'
import OrdersPage from '@/views/OrdersPage.vue'
import {useAuthStore} from "@/stores/auth";

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginPage,
    meta: { guestOnly: true }
  },
  {
    path: '/orders',
    component: OrdersPage,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  const isAuth = authStore.isAuth

  if (to.meta.requiresAuth && !isAuth) {
    return '/login'
  }

  if (to.meta.guestOnly && isAuth) {
    return '/orders'
  }
})

export default router