<template>
  <div id="app">
    <!-- 动态背景 -->
    <div class="background-animation">
      <div class="floating-bubble" v-for="i in 20" :key="i" :style="bubbleStyle(i)"></div>
    </div>
    
    <div class="container">
      <header class="app-header">
        <h1 class="app-title">
          <span class="weather-emoji">🌤️</span>
          天气助手
        </h1>
        <p class="app-subtitle">探索世界的天气脉搏</p>
      </header>
      
      <SearchBar 
        @search="handleSearch"
        @use-location="getLocationWeather"
      />
      
      <LoadingSpinner v-if="loading" />
      
      <ErrorMessage 
        v-else-if="error"
        :message="error"
        @retry="handleRetry"
      />
      
      <WeatherDisplay 
        v-else-if="weatherData"
        :weather-data="weatherData"
        :forecast-data="forecastData"
      />
      
      <div v-else class="welcome-section glass-card">
        <div class="welcome-content">
          <div class="welcome-illustration">
            <div class="weather-icon">🌎</div>
          </div>
          <div class="welcome-text">
            <h2>欢迎使用天气助手</h2>
            <p>输入城市名称或使用您的位置来获取精准的天气信息</p>
            <div class="feature-list">
              <div class="feature">
                <span class="feature-icon">🌡️</span>
                <span>实时温度</span>
              </div>
              <div class="feature">
                <span class="feature-icon">📅</span>
                <span>5天预报</span>
              </div>
              <div class="feature">
                <span class="feature-icon">📍</span>
                <span>位置服务</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SearchBar from './components/SearchBar.vue'
import WeatherDisplay from './components/WeatherDisplay.vue'
import LoadingSpinner from './components/LoadingSpinner.vue'
import ErrorMessage from './components/ErrorMessage.vue'
import { useWeather } from './composables/useWeather'
import { useGeolocation } from './composables/useGeolocation'

const {
  weatherData,
  forecastData,
  loading,
  error,
  fetchWeatherByCity,
  fetchWeatherByCoords,
  clearError
} = useWeather()

const { getLocation } = useGeolocation()

const handleSearch = async (city) => {
  await fetchWeatherByCity(city)
}

const getLocationWeather = async () => {
  try {
    const coords = await getLocation()
    await fetchWeatherByCoords(coords.latitude, coords.longitude)
  } catch (err) {
    error.value = '无法获取位置信息：' + err.message
  }
}

const handleRetry = () => {
  clearError()
}

// 背景气泡动画
const bubbleStyle = (index) => {
  const size = Math.random() * 60 + 20
  const duration = Math.random() * 20 + 10
  const delay = Math.random() * 5
  const left = Math.random() * 100
  const opacity = Math.random() * 0.3 + 0.1
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    opacity: opacity
  }
}
</script>

<style scoped>
.app-header {
  text-align: center;
  margin-bottom: 40px;
}

.app-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #ffeaa7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.weather-emoji {
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

.app-subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  font-weight: 300;
}

.welcome-section {
  text-align: center;
  padding: 60px 40px;
}

.welcome-content {
  max-width: 500px;
  margin: 0 auto;
}

.welcome-illustration {
  margin-bottom: 30px;
}

.weather-icon {
  font-size: 4rem;
  animation: bounce 2s ease-in-out infinite;
}

.welcome-text h2 {
  font-size: 2rem;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.welcome-text p {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 30px;
  line-height: 1.6;
}

.feature-list {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.feature {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.feature-icon {
  font-size: 1.5rem;
}

.feature span:last-child {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* 背景气泡 */
.floating-bubble {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: floatBubble linear infinite;
  bottom: -100px;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(5deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes floatBubble {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100vh) rotate(360deg);
    opacity: 0;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .app-title {
    font-size: 2.5rem;
  }
  
  .app-subtitle {
    font-size: 1rem;
  }
  
  .welcome-section {
    padding: 40px 20px;
  }
  
  .weather-icon {
    font-size: 3rem;
  }
  
  .welcome-text h2 {
    font-size: 1.5rem;
  }
  
  .feature-list {
    gap: 20px;
  }
}
</style>