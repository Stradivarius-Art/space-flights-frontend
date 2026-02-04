<script setup lang="ts">
import { register } from '@/services/api'
import { type RegisterForm } from '@/types'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const formData = ref<RegisterForm>({
  first_name: '',
  last_name: '',
  patronymic: '',
  email: '',
  password: '',
  birth_date: '',
})

const loading = ref(false)
const error = ref('')
const success = ref('')

const handleRegister = async () => {
  error.value = ''
  success.value = ''

  loading.value = true

  try {
    await register({
      first_name: formData.value.first_name,
      last_name: formData.value.last_name,
      patronymic: formData.value.patronymic,
      email: formData.value.email,
      password: formData.value.password,
      birth_date: formData.value.birth_date,
    })

    success.value = 'Регистрация успешна! Теперь можете войти.'

    formData.value = {
      first_name: '',
      last_name: '',
      patronymic: '',
      email: '',
      password: '',
      birth_date: '',
    }

    setTimeout(() => {
      router.push('/login')
    }, 2000)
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
    <h2>Регистрация</h2>

    <form @submit.prevent="handleRegister">
      <div class="form-group">
        <label>Имя: </label>
        <input v-model="formData.first_name" type="text" required placeholder="Иван" />
      </div>

      <div class="form-group">
        <label>Фамилия: </label>
        <input v-model="formData.last_name" type="text" required placeholder="Иванов" />
      </div>

      <div class="form-group">
        <label>Отчество: </label>
        <input v-model="formData.patronymic" type="text" required placeholder="Иванович" />
      </div>

      <div class="form-group">
        <label>E-mail: </label>
        <input v-model="formData.email" type="email" required placeholder="test@test.ru" />
      </div>

      <div class="form-group">
        <label>Пароль: </label>
        <input v-model="formData.password" type="password" required />
      </div>

      <div class="form-group">
        <label>Дата рождения: </label>
        <input v-model="formData.birth_date" type="date" required />
      </div>

      <div v-if="error" class="error">{{ error }}</div>
      <div v-else class="success">{{ success }}</div>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Загрузка...' : 'Зарегистрироваться' }}
      </button>

      <p class="switch-form">Уже есть аккаунт? <router-link to="/login"></router-link></p>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 400px;
  margin: 50 auto;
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

button {
  width: 100%;
  padding: 12px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  margin-top: 10px;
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
  color: #4caf50;
  cursor: pointer;
  text-decoration: underline;
}
</style>
