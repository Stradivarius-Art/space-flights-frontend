<template>
  <div class="home-view">
    <div class="auth-container">
      <h1 class="title">Космические миссии</h1>

      <div class="tabs">
        <button :class="['tab', { active: activeTab === 'login' }]" @click="activeTab = 'login'">
          Вход в систему
        </button>
        <button
          :class="['tab', { active: activeTab === 'register' }]"
          @click="activeTab = 'register'"
        >
          Регистрация
        </button>
      </div>

      <LoginForm v-if="activeTab === 'login'" @login-success="handleLoginSuccess" />
      <RegisterForm v-else @switch-to-login="activeTab = 'login'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import LoginForm from '@/views/LoginForm.vue'
import RegisterForm from '@/views/RegisterForm.vue'
import type { User } from '@/types/index'

const router = useRouter()
const activeTab = ref<'login' | 'register'>('login')

const handleLoginSuccess = (user: User, token: string) => {
  // Сохранение данных в localStorage
  localStorage.setItem('authToken', token)
  localStorage.setItem('authUser', JSON.stringify(user))

  // Переход на страницу Гагарин
  router.push({ name: 'gagarin' })
}
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.auth-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 500px;
}

.title {
  text-align: center;
  color: #333;
  margin: 0 0 30px 0;
  font-size: 28px;
  font-weight: 600;
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #e0e0e0;
}

.tab {
  flex: 1;
  padding: 12px 20px;
  background: none;
  border: none;
  color: #666;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}

.tab:hover {
  color: #667eea;
}

.tab.active {
  color: #667eea;
  border-bottom-color: #667eea;
}
</style>
