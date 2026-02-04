<template>
  <div id="app">
    <nav v-if="isAuthenticated" class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <h2>🚀 Космические миссии</h2>
        </div>

        <ul class="navbar-menu">
          <li>
            <router-link to="/gagarin" class="nav-link"> Гагарин </router-link>
          </li>
          <li>
            <router-link to="/mars" class="nav-link"> Заказ на Луне: Марс </router-link>
          </li>
          <li>
            <router-link to="/missions" class="nav-link"> Миссии </router-link>
          </li>
          <li>
            <router-link to="/flights" class="nav-link"> Список рейсов </router-link>
          </li>
          <li>
            <router-link to="/search" class="nav-link"> Поиск </router-link>
          </li>
        </ul>

        <div class="navbar-user">
          <span class="user-name">{{ authUser?.name || 'Пользователь' }}</span>
          <button @click="handleLogout" class="logout-btn">Выход</button>
        </div>
      </div>
    </nav>

    <main :class="{ 'with-navbar': isAuthenticated }">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { logout } from '@/services/api'
import type { User } from './types'

const router = useRouter()
const isAuthenticated = ref(false)
const authUser = ref<User | null>(null)

// Проверка авторизации при загрузке
onMounted(() => {
  const token = localStorage.getItem('authToken')
  const userStr = localStorage.getItem('authUser')

  if (token && userStr) {
    isAuthenticated.value = true
    authUser.value = JSON.parse(userStr)
  }
})

// Выход из системы
const handleLogout = async () => {
  const token = localStorage.getItem('authToken')
  if (!token) return

  try {
    await logout(token)
  } catch (error) {
    console.error('Ошибка при выходе:', error)
  } finally {
    // Очистка данных в любом случае
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser')
    isAuthenticated.value = false
    authUser.value = null

    // Перенаправление на главную
    router.push('/')
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.navbar-brand h2 {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.navbar-menu {
  display: flex;
  list-style: none;
  gap: 5px;
  flex: 1;
  justify-content: center;
}

.nav-link {
  display: block;
  padding: 10px 20px;
  color: white;
  text-decoration: none;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  font-weight: 600;
}

.navbar-user {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-name {
  font-weight: 500;
  font-size: 15px;
  opacity: 0.95;
}

.logout-btn {
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
}

main {
  flex: 1;
}

main.with-navbar {
  padding-top: 0;
}

@media (max-width: 968px) {
  .navbar-container {
    flex-direction: column;
    height: auto;
    padding: 15px 20px;
    gap: 15px;
  }

  .navbar-menu {
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
  }

  .navbar-user {
    width: 100%;
    justify-content: center;
  }
}
</style>
