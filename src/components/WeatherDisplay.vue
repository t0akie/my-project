<template>
  <div class="weather-display">
    <!-- 当前天气 -->
    <div class="current-weather glass-card">
      <div class="location-info">
        <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        <p class="update-time">更新于: {{ formatTime(weatherData.dt) }}</p>
      </div>
      
      <div class="weather-main">
        <div class="temperature-section">
          <img 
            :src="getWeatherIcon(weatherData.weather[0].icon)" 
            :alt="weatherData.weather[0].description"
            class="weather-icon"
          />
          <div class="temperature">
            {{ Math.round(weatherData.main.temp) }}°C
          </div>
        </div>
        
        <div class="weather-details">
          <p class="weather-description">
            {{ weatherData.weather[0].description }}
          </p>
          <div class="weather-stats">
            <div class="stat">
              <span class="label">体感温度:</span>
              <span class="value">{{ Math.round(weatherData.main.feels_like) }}°C</span>
            </div>
            <div class="stat">
              <span class="label">湿度:</span>
              <span class="value">{{ weatherData.main.humidity }}%</span>
            </div>
            <div class="stat">
              <span class="label">风速:</span>
              <span class="value">{{ weatherData.wind.speed }} m/s</span>
            </div>
            <div class="stat">
              <span class="label">气压:</span>
              <span class="value">{{ weatherData.main.pressure }} hPa</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 天气预报 -->
    <div class="forecast-section glass-card" v-if="forecastData">
      <h3 class="forecast-title">5天预报</h3>
      <div class="forecast-list">
        <div 
          v-for="day in getDailyForecast()" 
          :key="day.dt"
          class="forecast-item"
        >
          <div class="forecast-day">{{ formatDay(day.dt) }}</div>
          <img 
            :src="getWeatherIcon(day.weather.icon)" 
            :alt="day.weather.description"
            class="forecast-icon"
          />
          <div class="forecast-temp">
            <span class="max-temp">{{ Math.round(day.temp.max) }}°</span>
            <span class="min-temp">{{ Math.round(day.temp.min) }}°</span>
          </div>
          <div class="forecast-desc">{{ day.weather.description }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  weatherData: Object,
  forecastData: Object
})

const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatDay = (timestamp) => {
  const date = new Date(timestamp * 1000)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  if (date.toDateString() === today.toDateString()) {
    return '今天'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return '明天'
  } else {
    return date.toLocaleDateString('zh-CN', { weekday: 'short' })
  }
}

const getDailyForecast = () => {
  if (!props.forecastData) return []
  
  const daily = {}
  props.forecastData.list.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString()
    if (!daily[date]) {
      daily[date] = {
        dt: item.dt,
        temp: { 
          max: item.main.temp_max, 
          min: item.main.temp_min 
        },
        weather: item.weather[0],
        humidity: item.main.humidity,
        wind: item.wind.speed
      }
    } else {
      // 更新最高和最低温度
      if (item.main.temp_max > daily[date].temp.max) {
        daily[date].temp.max = item.main.temp_max
      }
      if (item.main.temp_min < daily[date].temp.min) {
        daily[date].temp.min = item.main.temp_min
      }
    }
  })
  
  return Object.values(daily).slice(0, 5)
}
</script>

<style scoped>
.weather-display {
  animation: fadeInUp 0.6s ease-out;
}

.location-info {
  text-align: center;
  margin-bottom: 30px;
}

.location-info h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #ffeaa7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.update-time {
  color: var(--text-secondary);
  font-size: 1rem;
  font-weight: 300;
}

.weather-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  margin-bottom: 40px;
}

.temperature-section {
  text-align: center;
}

.weather-icon {
  width: 140px;
  height: 140px;
  filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.2));
  animation: float 3s ease-in-out infinite;
}

.temperature {
  font-size: 4.5rem;
  font-weight: 800;
  margin-top: 10px;
  background: linear-gradient(135deg, #ffffff 0%, #74b9ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.weather-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.weather-description {
  font-size: 1.5rem;
  color: var(--text-secondary);
  text-transform: capitalize;
  font-weight: 500;
}

.weather-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.stat:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(5px);
}

.label {
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

.value {
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.1rem;
}

/* 天气预报样式 */
.forecast-section {
  margin-top: 40px;
}

.forecast-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 30px;
  text-align: center;
  color: var(--text-primary);
}

.forecast-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.forecast-item {
  text-align: center;
  padding: 25px 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.forecast-item:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

.forecast-day {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
  font-size: 1rem;
}

.forecast-icon {
  width: 70px;
  height: 70px;
  margin: 12px 0;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
}

.forecast-temp {
  margin: 12px 0;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.max-temp {
  font-weight: bold;
  color: #ff7675;
  font-size: 1.2rem;
}

.min-temp {
  color: #74b9ff;
  font-size: 1.1rem;
}

.forecast-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-transform: capitalize;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* 响应式设计 */
@media (max-width: 968px) {
  .weather-main {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }
  
  .weather-stats {
    grid-template-columns: 1fr;
  }
  
  .forecast-list {
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  }
}

@media (max-width: 768px) {
  .location-info h2 {
    font-size: 2rem;
  }
  
  .temperature {
    font-size: 3.5rem;
  }
  
  .weather-icon {
    width: 120px;
    height: 120px;
  }
  
  .forecast-item {
    padding: 20px 12px;
  }
  
  .forecast-icon {
    width: 60px;
    height: 60px;
  }
}

@media (max-width: 480px) {
  .forecast-list {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .temperature {
    font-size: 3rem;
  }
  
  .weather-icon {
    width: 100px;
    height: 100px;
  }
}
</style>