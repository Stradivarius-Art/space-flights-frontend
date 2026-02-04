<script setup lang="ts">
import { logout } from '@/services/api'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const userName = ref('')

onMounted(() => {
  const user = localStorage.getItem('user')
  if (user) {
    const userData = JSON.parse(user)
    userName.value = userData.name
  }
})

const handleLogout = async () => {
  try {
    const token = localStorage.getItem('auth_token')
    if (token) {
      await logout(token)
    }
  } catch (err) {
    console.error('Ошибка при выходе:', err)
  } finally {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    router.push('/login')
  }
}
</script>

<template>
  <div class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <router-link to="/">Космические Миссии</router-link>
      </div>

      <div class="nav-menu">
        <router-link to="/" class="nav-link">Главная</router-link>
        <router-link to="/gagarin" class="nav-link">Гагарин</router-link>
        <router-link to="/missions" class="nav-link">Миссии</router-link>
        <router-link to="/flights" class="nav-link">Космические рейсы</router-link>
        <router-link to="/search" class="nav-link">Поиск</router-link>
      </div>

      <div class="nav-user">
        <span class="user-name">{{ userName }}</span>
        <button @click="handleLogout" class="logout-btn">Выйти</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.navbar {
  background: #1976d2;
  color: white;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
}

.nav-brand a {
  color: white;
  text-decoration: none;
  font-size: 20px;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  gap: 20px;
  flex: 1;
  justify-content: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background 0.3s;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
}

.nav-user {
  display: flex;
  gap: 15px;
  align-items: center;
}

.user-name {
  font-size: 14px;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
