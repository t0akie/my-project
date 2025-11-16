<<template>
  <div class="loading-container glass-card">
    <div class="loading-content">
      <div class="spinner-wrapper">
        <div class="spinner"></div>
        <div class="spinner-ring"></div>
      </div>
      <p class="loading-text">正在获取天气数据</p>
      <p class="loading-subtext">请稍候...</p>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.loading-container {
  text-align: center;
  padding: 80px 40px;
}

.loading-content {
  max-width: 300px;
  margin: 0 auto;
}

.spinner-wrapper {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto 30px;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 3px solid rgba(255, 255, 255, 0.2);
  border-top: 3px solid #74b9ff;
  border-radius: 50%;
  animation: spin 1.5s linear infinite;
  position: absolute;
  top: 10px;
  left: 10px;
}

.spinner-ring {
  width: 80px;
  height: 80px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  position: absolute;
  top: 0;
  left: 0;
  animation: pulse 2s ease-in-out infinite;
}

.loading-text {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.loading-subtext {
  font-size: 1rem;
  color: var(--text-secondary);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.7; }
}

@media (max-width: 768px) {
  .loading-container {
    padding: 60px 30px;
  }
  
  .spinner-wrapper {
    width: 60px;
    height: 60px;
  }
  
  .spinner {
    width: 40px;
    height: 40px;
    top: 10px;
    left: 10px;
  }
  
  .spinner-ring {
    width: 60px;
    height: 60px;
  }
  
  .loading-text {
    font-size: 1.1rem;
  }
}
</style>