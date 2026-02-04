<template>
  <div class="mars-order-view">
    <h1>Заказ на Луне: Марс</h1>

    <div class="order-container">
      <div class="mission-info">
        <h2>Миссия на Марс</h2>
        <p class="mission-description">
          Забронируйте место на историческом полёте на Марс. Путешествие длительностью 7 месяцев с
          возможностью исследования красной планеты в течение 18 месяцев.
        </p>
      </div>

      <form @submit.prevent="submitOrder" class="order-form">
        <div class="form-section">
          <h3>Детали миссии</h3>

          <div class="form-group">
            <label for="mission-type">Тип миссии:</label>
            <select id="mission-type" v-model="orderForm.missionType" required>
              <option value="">Выберите тип</option>
              <option value="research">Научная экспедиция</option>
              <option value="tourism">Космический туризм</option>
              <option value="colonization">Колонизация</option>
            </select>
          </div>

          <div class="form-group">
            <label for="departure-date">Дата вылета:</label>
            <input
              type="date"
              id="departure-date"
              v-model="orderForm.departureDate"
              :min="minDate"
              required
            />
          </div>

          <div class="form-group">
            <label for="crew-size">Количество участников:</label>
            <input
              type="number"
              id="crew-size"
              v-model.number="orderForm.crewSize"
              min="1"
              max="10"
              required
            />
          </div>

          <div class="form-group">
            <label for="cabin-class">Класс каюты:</label>
            <select id="cabin-class" v-model="orderForm.cabinClass" required>
              <option value="">Выберите класс</option>
              <option value="economy">Эконом</option>
              <option value="business">Бизнес</option>
              <option value="first">Первый класс</option>
            </select>
          </div>
        </div>

        <div class="form-section">
          <h3>Дополнительные опции</h3>

          <div class="checkbox-group">
            <label>
              <input type="checkbox" v-model="orderForm.options.spacesuit" />
              <span>Персональный скафандр</span>
            </label>
            <label>
              <input type="checkbox" v-model="orderForm.options.training" />
              <span>Предполетная подготовка (6 месяцев)</span>
            </label>
            <label>
              <input type="checkbox" v-model="orderForm.options.insurance" />
              <span>Космическая страховка</span>
            </label>
            <label>
              <input type="checkbox" v-model="orderForm.options.meals" />
              <span>Премиум питание</span>
            </label>
          </div>
        </div>

        <div class="form-section">
          <h3>Комментарии</h3>
          <textarea
            v-model="orderForm.comments"
            placeholder="Дополнительные пожелания или вопросы..."
            rows="4"
          ></textarea>
        </div>

        <div class="price-summary">
          <div class="price-item">
            <span>Базовая стоимость:</span>
            <strong>{{ basePrice.toLocaleString() }} ₽</strong>
          </div>
          <div class="price-item total">
            <span>Итого:</span>
            <strong>{{ totalPrice.toLocaleString() }} ₽</strong>
          </div>
        </div>

        <div v-if="successMessage" class="success-message">
          {{ successMessage }}
        </div>

        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>

        <button type="submit" class="submit-btn" :disabled="isSubmitting">
          {{ isSubmitting ? 'Отправка...' : 'Забронировать миссию' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface OrderForm {
  missionType: string
  departureDate: string
  crewSize: number
  cabinClass: string
  options: {
    spacesuit: boolean
    training: boolean
    insurance: boolean
    meals: boolean
  }
  comments: string
}

const orderForm = ref<OrderForm>({
  missionType: '',
  departureDate: '',
  crewSize: 1,
  cabinClass: '',
  options: {
    spacesuit: false,
    training: false,
    insurance: false,
    meals: false,
  },
  comments: '',
})

const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

// Минимальная дата - завтра
const minDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

// Расчет базовой цены
const basePrice = computed(() => {
  const prices = {
    research: 50000000,
    tourism: 100000000,
    colonization: 150000000,
  }
  const cabinMultiplier = {
    economy: 1,
    business: 1.5,
    first: 2.5,
  }

  const base = prices[orderForm.value.missionType as keyof typeof prices] || 0
  const multiplier =
    cabinMultiplier[orderForm.value.cabinClass as keyof typeof cabinMultiplier] || 1

  return base * multiplier * orderForm.value.crewSize
})

// Расчет общей цены с опциями
const totalPrice = computed(() => {
  let total = basePrice.value

  if (orderForm.value.options.spacesuit) total += 5000000 * orderForm.value.crewSize
  if (orderForm.value.options.training) total += 10000000 * orderForm.value.crewSize
  if (orderForm.value.options.insurance) total += 20000000 * orderForm.value.crewSize
  if (orderForm.value.options.meals) total += 3000000 * orderForm.value.crewSize

  return total
})

const submitOrder = async () => {
  isSubmitting.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    // Имитация отправки на сервер
    await new Promise((resolve) => setTimeout(resolve, 1500))

    successMessage.value = `Заказ успешно оформлен! Номер заказа: MARS-${Date.now()}`

    // Сброс формы через 3 секунды
    setTimeout(() => {
      orderForm.value = {
        missionType: '',
        departureDate: '',
        crewSize: 1,
        cabinClass: '',
        options: {
          spacesuit: false,
          training: false,
          insurance: false,
          meals: false,
        },
        comments: '',
      }
      successMessage.value = ''
    }, 3000)
  } catch (error) {
    errorMessage.value = 'Ошибка при оформлении заказа. Попробуйте снова.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.mars-order-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 30px 20px;
}

h1 {
  color: #333;
  margin-bottom: 30px;
  font-size: 32px;
}

.order-container {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.mission-info {
  margin-bottom: 40px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.mission-info h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
}

.mission-description {
  margin: 0;
  line-height: 1.6;
  opacity: 0.95;
}

.order-form {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-section h3 {
  color: #333;
  margin: 0;
  font-size: 20px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #555;
  font-weight: 500;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-section textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-section textarea:focus {
  outline: none;
  border-color: #667eea;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 10px;
  border-radius: 6px;
  transition: background-color 0.2s ease;
}

.checkbox-group label:hover {
  background-color: #f8f9fa;
}

.checkbox-group input[type='checkbox'] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.checkbox-group span {
  color: #555;
  font-size: 15px;
}

.price-summary {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #555;
  font-size: 16px;
}

.price-item.total {
  padding-top: 15px;
  border-top: 2px solid #ddd;
  font-size: 20px;
  color: #333;
}

.success-message {
  padding: 15px;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 6px;
  color: #155724;
}

.error-message {
  padding: 15px;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 6px;
  color: #721c24;
}

.submit-btn {
  padding: 15px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
