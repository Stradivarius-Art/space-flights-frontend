<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/services/api'
import type { User } from '@/types'

interface LoginData {
  email: string
  password: string
}

const router = useRouter()

const formData = ref<LoginData>({
  email: '',
  password: '',
})

const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    const response = await login({
      email: formData.value.email,
      password: formData.value.password,
    })

    // Сохраняем токен в localStorage
    localStorage.setItem('auth_token', response.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.user))

    router.push('/')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Ошибка соединения с сервером'
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="form-container">
    <h2>Вход в систему</h2>

    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label>Email:</label>
        <input v-model="formData.email" type="email" required placeholder="example@mail.com" />
      </div>

      <div class="form-group">
        <label>Пароль:</label>
        <input v-model="formData.password" type="password" required placeholder="Введите пароль" />
      </div>

      <div v-if="error" class="error">{{ error }}</div>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Загрузка...' : 'Войти' }}
      </button>

      <p class="switch-form">
        Нет аккаунта? <router-link to="/register">Зарегистрироваться</router-link>
      </p>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 30px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #2196f3;
}

button {
  width: 100%;
  padding: 12px;
  background: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

button:hover:not(:disabled) {
  background: #0b7dda;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.error {
  color: #f44336;
  background: #ffebee;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  text-align: center;
}

.success {
  color: #4caf50;
  background: #e8f5e9;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  text-align: center;
}

.switch-form {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.switch-form a {
  color: #2196f3;
  cursor: pointer;
  text-decoration: none;
}

.switch-form a:hover {
  color: #0b7dda;
  text-decoration: underline;
}
</style>
