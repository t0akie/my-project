<template>
  <div class="search-bar glass-card">
    <div class="search-input-group">
      <div class="input-container">
        <span class="search-icon">🔍</span>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="输入城市名称（中文或英文）..."
          @input="handleInput"
          @keyup.enter="handleSearch"
          class="search-input"
        />
      </div>
      <button @click="handleSearch" class="search-button">
        搜索
      </button>
    </div>
    
    <button @click="handleLocation" class="location-button">
      <span class="location-icon">📍</span>
      使用当前位置
    </button>

    <!-- 搜索建议 -->
    <div v-if="showSuggestions && suggestions.length" class="suggestions">
      <div
        v-for="suggestion in suggestions"
        :key="suggestion"
        @click="selectSuggestion(suggestion)"
        class="suggestion-item"
      >
        {{ suggestion }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// 确保正确导入城市映射工具
import { getCitySuggestions, normalizeCityName } from '../utils/cityMapping'

const emit = defineEmits(['search', 'use-location'])

const searchQuery = ref('')
const showSuggestions = ref(false)
const suggestions = ref([])

const handleInput = () => {
  if (searchQuery.value.length > 0) {
    // 使用城市映射获取搜索建议
    suggestions.value = getCitySuggestions(searchQuery.value)
    showSuggestions.value = suggestions.value.length > 0
    
    // 调试信息
    console.log('输入:', searchQuery.value)
    console.log('搜索建议:', suggestions.value)
  } else {
    showSuggestions.value = false
    suggestions.value = []
  }
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // 使用城市映射标准化城市名称
    const originalCity = searchQuery.value.trim()
    const normalizedCity = normalizeCityName(originalCity)
    
    console.log('搜索请求:')
    console.log('- 原始输入:', originalCity)
    console.log('- 标准化后:', normalizedCity)
    
    // 发送标准化后的城市名称
    emit('search', normalizedCity)
    showSuggestions.value = false
  }
}

const handleLocation = () => {
  console.log('使用位置服务')
  emit('use-location')
}

const selectSuggestion = (suggestion) => {
  searchQuery.value = suggestion
  const normalizedCity = normalizeCityName(suggestion)
  
  console.log('选择建议:')
  console.log('- 建议:', suggestion)
  console.log('- 标准化后:', normalizedCity)
  
  emit('search', normalizedCity)
  showSuggestions.value = false
}

// 点击外部关闭建议
const closeSuggestions = (event) => {
  if (!event.target.closest('.search-bar')) {
    showSuggestions.value = false
  }
}

// 添加全局点击监听
if (typeof window !== 'undefined') {
  window.addEventListener('click', closeSuggestions)
}
</script>

<style scoped>
.search-bar {
  position: relative;
  margin-bottom: 30px;
}

.search-input-group {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.input-container {
  position: relative;
  flex: 1;
}

.search-input {
  width: 100%;
  padding: 20px 20px 20px 50px;
  border: none;
  border-radius: 16px;
  font-size: 16px;
  outline: none;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.search-input:focus {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

.search-icon {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  color: rgba(255, 255, 255, 0.7);
}

.search-button, .location-button {
  padding: 20px 30px;
  border: none;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.search-button {
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
}

.search-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(116, 185, 255, 0.4);
}

.location-button {
  background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
  color: white;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.location-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(108, 92, 231, 0.4);
}

.location-icon {
  font-size: 18px;
}

.suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-top: 8px;
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.suggestion-item {
  padding: 16px 20px;
  cursor: pointer;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  color: #333;
}

.suggestion-item:hover {
  background: rgba(116, 185, 255, 0.1);
  padding-left: 25px;
}

.suggestion-item:last-child {
  border-bottom: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-input-group {
    flex-direction: column;
  }
  
  .search-button {
    width: 100%;
  }
  
  .search-input {
    padding: 16px 16px 16px 45px;
  }
  
  .search-button, .location-button {
    padding: 16px 20px;
  }
}
</style>