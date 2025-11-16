import { ref } from 'vue'
import axios from 'axios'
import { normalizeCityName } from '../utils/cityMapping'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = import.meta.env.VITE_OPENWEATHER_BASE_URL

// 创建 axios 实例
const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10秒超时
})

export const useWeather = () => {
  const weatherData = ref(null)
  const forecastData = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchWeatherByCity = async (city) => {
    // 重置状态
    loading.value = true
    error.value = null
    weatherData.value = null
    forecastData.value = null
    
    try {
      // 标准化城市名称（中英文映射）
      const normalizedCity = normalizeCityName(city)
      console.log(`搜索城市: ${city} -> ${normalizedCity}`)

      // 并行请求当前天气和天气预报
      const [weatherResponse, forecastResponse] = await Promise.all([
        weatherApi.get('/weather', {
          params: {
            q: normalizedCity,
            appid: API_KEY,
            units: 'metric', // 摄氏度
            lang: 'zh_cn'    // 中文结果
          }
        }),
        weatherApi.get('/forecast', {
          params: {
            q: normalizedCity,
            appid: API_KEY,
            units: 'metric',
            lang: 'zh_cn'
          }
        })
      ])

      // 设置数据
      weatherData.value = weatherResponse.data
      forecastData.value = forecastResponse.data
      
      console.log('天气数据获取成功:', weatherResponse.data.name)
      
    } catch (err) {
      handleError(err, city)
    } finally {
      loading.value = false
    }
  }

  const fetchWeatherByCoords = async (lat, lon) => {
    loading.value = true
    error.value = null
    weatherData.value = null
    forecastData.value = null
    
    try {
      console.log(`根据坐标获取天气: ${lat}, ${lon}`)

      const [weatherResponse, forecastResponse] = await Promise.all([
        weatherApi.get('/weather', {
          params: {
            lat: lat,
            lon: lon,
            appid: API_KEY,
            units: 'metric',
            lang: 'zh_cn'
          }
        }),
        weatherApi.get('/forecast', {
          params: {
            lat: lat,
            lon: lon,
            appid: API_KEY,
            units: 'metric',
            lang: 'zh_cn'
          }
        })
      ])

      weatherData.value = weatherResponse.data
      forecastData.value = forecastResponse.data
      
      console.log('位置天气获取成功:', weatherResponse.data.name)
      
    } catch (err) {
      handleError(err, '当前位置')
    } finally {
      loading.value = false
    }
  }

  const handleError = (err, location) => {
    console.error('天气API错误:', err)
    
    if (err.response) {
      // API 返回了错误状态码
      switch (err.response.status) {
        case 400:
          error.value = '请求参数错误'
          break
        case 401:
          error.value = 'API密钥无效或过期，请检查配置'
          break
        case 404:
          error.value = `未找到城市: ${location}，请检查拼写或尝试其他城市`
          break
        case 429:
          error.value = '请求过于频繁，请稍后再试'
          break
        case 500:
        case 502:
        case 503:
          error.value = '天气服务暂时不可用，请稍后重试'
          break
        default:
          error.value = `获取天气数据失败 (${err.response.status})`
      }
    } else if (err.request) {
      // 请求已发出但没有收到响应
      if (err.code === 'ECONNABORTED') {
        error.value = '请求超时，请检查网络连接'
      } else {
        error.value = '网络连接失败，请检查网络设置'
      }
    } else {
      // 其他错误
      error.value = `发生未知错误: ${err.message}`
    }
    
    // 在开发模式下显示详细错误
    if (import.meta.env.DEV) {
      console.error('详细错误信息:', err)
    }
  }

  const clearError = () => {
    error.value = null
  }

  const clearData = () => {
    weatherData.value = null
    forecastData.value = null
    error.value = null
  }

  // 获取天气图标URL
  const getWeatherIconUrl = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  }

  // 格式化温度
  const formatTemperature = (temp) => {
    return Math.round(temp)
  }

  // 获取每日预报（从5天预报中提取每天的数据）
  const getDailyForecast = () => {
    if (!forecastData.value) return []
    
    const dailyData = {}
    
    forecastData.value.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString()
      
      if (!dailyData[date]) {
        dailyData[date] = {
          dt: item.dt,
          temp: {
            day: item.main.temp,
            min: item.main.temp_min,
            max: item.main.temp_max
          },
          weather: item.weather[0],
          humidity: item.main.humidity,
          wind: item.wind.speed,
          pressure: item.main.pressure
        }
      } else {
        // 更新最低和最高温度
        if (item.main.temp_min < dailyData[date].temp.min) {
          dailyData[date].temp.min = item.main.temp_min
        }
        if (item.main.temp_max > dailyData[date].temp.max) {
          dailyData[date].temp.max = item.main.temp_max
        }
      }
    })
    
    return Object.values(dailyData).slice(0, 5) // 返回最多5天
  }

  return {
    // 状态
    weatherData,
    forecastData,
    loading,
    error,
    
    // 方法
    fetchWeatherByCity,
    fetchWeatherByCoords,
    clearError,
    clearData,
    
    // 工具函数
    getWeatherIconUrl,
    formatTemperature,
    getDailyForecast
  }
}