<template>
  <div class="gagarin-view">
    <h1>Информация о Гагарине</h1>

    <div class="content-card">
      <div class="info-section">
        <h2>Юрий Алексеевич Гагарин</h2>
        <p class="subtitle">Первый человек в космосе</p>

        <div class="info-grid">
          <div class="info-item">
            <strong>Дата рождения:</strong>
            <span>9 марта 1934 года</span>
          </div>
          <div class="info-item">
            <strong>Место рождения:</strong>
            <span>Клушино, Смоленская область</span>
          </div>
          <div class="info-item">
            <strong>Дата полёта:</strong>
            <span>12 апреля 1961 года</span>
          </div>
          <div class="info-item">
            <strong>Корабль:</strong>
            <span>Восток-1</span>
          </div>
          <div class="info-item">
            <strong>Длительность полёта:</strong>
            <span>108 минут</span>
          </div>
          <div class="info-item">
            <strong>Позывной:</strong>
            <span>«Кедр»</span>
          </div>
        </div>

        <div class="description">
          <h3>О полёте</h3>
          <p>
            12 апреля 1961 года Юрий Гагарин на корабле «Восток-1» стал первым человеком в мировой
            истории, совершившим полёт в космическое пространство. Ракета-носитель «Восток» с
            кораблём «Восток-1» была запущена с космодрома Байконур.
          </p>
          <p>
            После 108 минут полёта Гагарин успешно приземлился в Саратовской области, неподалёку от
            города Энгельса. Начиная с 12 апреля 1962 года день полёта Гагарина в космос был
            объявлен праздником — Днём космонавтики.
          </p>
        </div>

        <div class="quote">
          <p>
            «Облетев Землю в корабле-спутнике, я увидел, как прекрасна наша планета. Люди, будем
            хранить и приумножать эту красоту, а не разрушать её!»
          </p>
          <cite>— Юрий Гагарин</cite>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Статический контент, логика не требуется
</script>

<style scoped>
.gagarin-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 20px;
}

h1 {
  color: #333;
  margin-bottom: 30px;
  font-size: 32px;
}

.content-card {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.info-section h2 {
  color: #667eea;
  margin: 0 0 10px 0;
  font-size: 28px;
}

.subtitle {
  color: #666;
  font-size: 18px;
  margin: 0 0 30px 0;
  font-style: italic;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 30px 0;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.info-item strong {
  color: #333;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-item span {
  color: #555;
  font-size: 16px;
}

.description {
  margin: 40px 0;
}

.description h3 {
  color: #333;
  margin: 0 0 15px 0;
  font-size: 22px;
}

.description p {
  color: #555;
  line-height: 1.8;
  margin: 0 0 15px 0;
  text-align: justify;
}

.quote {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30px;
  border-radius: 12px;
  color: white;
  margin-top: 40px;
}

.quote p {
  font-size: 18px;
  line-height: 1.6;
  margin: 0 0 15px 0;
  font-style: italic;
}

.quote cite {
  display: block;
  text-align: right;
  font-size: 16px;
  opacity: 0.9;
}
</style>
