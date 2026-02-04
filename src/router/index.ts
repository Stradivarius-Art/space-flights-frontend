import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import GagarinView from '@/views/GagarinView.vue'
import MarsOrderView from '@/views/MarsOrderView.vue'
import MissionsView from '@/views/MissionsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresGuest: true },
    },
    {
      path: '/gagarin',
      name: 'gagarin',
      component: GagarinView,
      meta: { requiresAuth: true },
    },
    {
      path: '/mars',
      name: 'mars',
      component: MarsOrderView,
      meta: { requiresAuth: true },
    },
    {
      path: '/missions',
      name: 'missions',
      component: MissionsView,
      meta: { requiresAuth: true },
    },
  ],
})

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes,
// })

// Navigation guard для проверки авторизации
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('authToken')
  const isAuthenticated = !!token

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Требуется авторизация, но пользователь не авторизован
    next({ name: 'home' })
  } else if (to.meta.requiresGuest && isAuthenticated) {
    // Страница для гостей, но пользователь уже авторизован
    next({ name: 'gagarin' })
  } else {
    next()
  }
})

export default router
