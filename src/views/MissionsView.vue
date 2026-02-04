<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Mission } from '@/types'
import { getMissions } from '@/services/api'

const router = useRouter()
const missions = ref<Mission[]>([])
const loading = ref(false)
const expandedMission = ref<number | null>(null)

onMounted(() => {
  fetchMissions()
})

const fetchMissions = async () => {
  loading.value = true
  try {
    const response = await getMissions()
    missions.value = response.data
  } catch (error) {
    console.error('Ошибка при загрузке миссий:', error)
  } finally {
    loading.value = false
  }
}

const toggleMission = (id: number) => {
  expandedMission.value = expandedMission.value === id ? null : id
}

const handleEdit = (missionId: number) => {
  router.push(`/missions/edit/${missionId}`)
}

// const handleDelete = async (missionId: number) => {
//   if (confirm('Вы уверены, что хотите удалить эту миссию?')) {
//     try {
//       await deleteMission(missionId)
//       fetchMissions() // Обновляем список
//     } catch (error) {
//       console.error('Ошибка при удалении миссии:', error)
//     }
//   }
// }

const goToCreateMission = () => {
  router.push('/missions/create')
}
</script>

<template>
  <div class="missions-container">
    <div class="missions-header">
      <h1>Список космических миссий</h1>
      <button @click="goToCreateMission" class="btn-primary">+ Добавить миссию</button>
    </div>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-else class="missions-list">
      <div v-for="mission in missions" :key="mission.id" class="mission-item">
        <div class="mission-header" @click="toggleMission(mission.id)">
          <h3>{{ mission.name }}</h3>
          <span class="arrow">
            {{ expandedMission === mission.id ? '▲' : '▼' }}
          </span>
        </div>

        <div v-if="expandedMission === mission.id" class="mission-details">
          <div class="mission-info">
            <div class="info-row">
              <span class="label">Дата запуска:</span>
              <span class="value">{{ mission.launch_date }}</span>
            </div>
            <div class="info-row">
              <span class="label">Дата посадки:</span>
              <span class="value">{{ mission.landing_date }}</span>
            </div>
            <div class="info-row">
              <span class="label">Место запуска:</span>
              <!-- <span class="value">{{ mission.launch_location }}</span> -->
            </div>
            <!-- Добавьте остальные поля по аналогии -->

            <div v-if="mission.spaceship" class="spaceship-info">
              <h4>Космический корабль:</h4>
              <div class="info-row">
                <span class="label">Лётный модуль:</span>
                <span class="value">{{ mission.spaceship.command_module }}</span>
              </div>
              <div class="info-row">
                <span class="label">Управляющий модуль:</span>
                <span class="value">{{ mission.spaceship.martian_module }}</span>
              </div>
            </div>

            <div v-if="mission.participants?.length" class="participants">
              <h4>Участники:</h4>
              <ul>
                <li v-for="participant in mission.participants" :key="participant.id">
                  {{ participant.name }}
                </li>
              </ul>
            </div>
          </div>

          <div class="mission-actions">
            <button @click="handleEdit(mission.id)" class="btn-edit">Редактировать</button>
            <!-- <button @click="handleDelete(mission.id)" class="btn-delete">Удалить</button> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.missions-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.missions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.missions-header h1 {
  color: #1976d2;
}

.mission-item {
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
}

.mission-header {
  background: #f5f5f5;
  padding: 15px 20px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s;
}

.mission-header:hover {
  background: #e0e0e0;
}

.mission-header h3 {
  margin: 0;
  color: #333;
}

.arrow {
  font-size: 12px;
}

.mission-details {
  padding: 20px;
  background: white;
}

.mission-info {
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  margin-bottom: 10px;
}

.label {
  font-weight: 600;
  color: #555;
  width: 200px;
  flex-shrink: 0;
}

.value {
  color: #333;
}

.spaceship-info,
.participants {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.spaceship-info h4,
.participants h4 {
  margin-bottom: 15px;
  color: #444;
}

.participants ul {
  list-style: none;
  padding: 0;
}

.participants li {
  padding: 5px 0;
  border-bottom: 1px solid #f0f0f0;
}

.mission-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.btn-edit {
  background: #ff9800;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-delete {
  background: #f44336;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary {
  background: #1976d2;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}
</style>
