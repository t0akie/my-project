<template>
  <div class="error-container glass-card">
    <div class="error-content">
      <div class="error-icon">⚠️</div>
      <h3 class="error-title">哎呀，出错了</h3>
      <p class="error-message">{{ message }}</p>
      <button @click="handleRetry" class="retry-button">
        <span class="retry-icon">🔄</span>
        重新尝试
      </button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['retry'])

const props = defineProps({
  message: String
})

const handleRetry = () => {
  emit('retry')
}
</script>

<style scoped>
.error-container {
  text-align: center;
  padding: 60px 40px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 118, 117, 0.1) 100%);
  border: 1px solid rgba(255, 118, 117, 0.2);
}

.error-content {
  max-width: 400px;
  margin: 0 auto;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  animation: shake 0.5s ease-in-out;
}

.error-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  color: #ff7675;
}

.error-message {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 30px;
  line-height: 1.5;
}

.retry-button {
  padding: 16px 32px;
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 auto;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.retry-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(116, 185, 255, 0.4);
}

.retry-icon {
  font-size: 1.2rem;
  animation: spin 2s linear infinite;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .error-container {
    padding: 40px 20px;
  }
  
  .error-icon {
    font-size: 3rem;
  }
  
  .error-title {
    font-size: 1.5rem;
  }
  
  .error-message {
    font-size: 1rem;
  }
  
  .retry-button {
    padding: 14px 28px;
  }
}
</style>