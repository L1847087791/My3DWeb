<script setup>
import { ref, onMounted } from 'vue'

const heroSection = ref(null)
const features = ref([
  {
    icon: '🎨',
    title: '创意设计',
    description: '融合现代设计理念与3D技术，打造独特的视觉体验'
  },
  {
    icon: '🚀',
    title: '技术驱动',
    description: '基于Vue3、Three.js等前沿技术，构建高性能Web应用'
  },
  {
    icon: '💡',
    title: '创新思维',
    description: '持续探索新技术，将创意想法转化为现实产品'
  },
  {
    icon: '🌐',
    title: '全栈开发',
    description: '从前端交互到后端服务，提供完整的解决方案'
  }
])

const stats = ref([
  { number: '50+', label: '项目经验' },
  { number: '3年+', label: '开发经验' },
  { number: '10+', label: '技术栈' },
  { number: '100%', label: '客户满意度' }
])

onMounted(() => {
  // 添加动画效果
  if (heroSection.value) {
    heroSection.value.classList.add('animate-in')
  }
})
</script>

<template>
  <div class="home-container">
    <!-- Hero Section -->
    <section ref="heroSection" class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          欢迎来到 <span class="gradient-text">My3DWeb</span>
        </h1>
        <p class="hero-subtitle">
          一个融合创意设计与前沿技术的个人作品集网站
        </p>
        <p class="hero-description">
          这里展示了我在Web开发、3D交互设计、用户体验等领域的探索与实践。
          通过Vue3、Three.js等现代技术栈，创造沉浸式的数字体验。
        </p>
        <div class="hero-buttons">
          <router-link to="/blog" class="btn btn-primary">访问博客</router-link>
          <router-link to="/log" class="btn btn-logdary">查看日志</router-link>
          <router-link to="/about" class="btn btn-secondary">了解更多</router-link>
        </div>
      </div>
      <div class="hero-visual">
        <div class="floating-card">
          <div class="card-content">
            <div class="tech-icon">⚡</div>
            <h3>现代技术栈</h3>
            <p>Vue3 + Vite + Three.js</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="section-header">
        <h2>核心特色</h2>
        <p>专注于创新技术与用户体验的完美结合</p>
      </div>
      <div class="features-grid">
        <div v-for="feature in features" :key="feature.title" class="feature-card">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-item">
          <div class="stat-number">{{ stat.number }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Tech Stack Section -->
    <section class="tech-section">
      <div class="section-header">
        <h2>技术栈</h2>
        <p>掌握的主要技术与工具</p>
      </div>
      <div class="tech-grid">
        <div class="tech-category">
          <h3>前端技术</h3>
          <div class="tech-tags">
            <span class="tech-tag">Vue.js</span>
            <span class="tech-tag">React</span>
            <span class="tech-tag">TypeScript</span>
            <span class="tech-tag">Three.js</span>
            <span class="tech-tag">WebGL</span>
          </div>
        </div>
        <div class="tech-category">
          <h3>开发工具</h3>
          <div class="tech-tags">
            <span class="tech-tag">Vite</span>
            <span class="tech-tag">Webpack</span>
            <span class="tech-tag">Git</span>
            <span class="tech-tag">VS Code</span>
            <span class="tech-tag">Figma</span>
          </div>
        </div>
        <div class="tech-category">
          <h3>后端技术</h3>
          <div class="tech-tags">
            <span class="tech-tag">Node.js</span>
            <span class="tech-tag">Express</span>
            <span class="tech-tag">MongoDB</span>
            <span class="tech-tag">MySQL</span>
            <span class="tech-tag">Docker</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-content">
        <h2>准备开始你的项目？</h2>
        <p>让我们一起创造令人惊艳的数字体验</p>
        <router-link to="/about" class="btn btn-primary btn-large">联系我</router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero-section {
  display: flex;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  gap: 4rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.hero-section.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.hero-content {
  flex: 1;
  color: white;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: bold;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.gradient-text {
  background: linear-gradient(45deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  opacity: 0.9;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.8;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-logdary {
  background: linear-gradient(45deg, #6b7fff, #834ecd);
  color: white;
}

.btn-logdary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.hero-visual {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.floating-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  color: white;
  animation: float 6s ease-in-out infinite;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0px);
  }

  50% {
    transform: translateY(-20px);
  }
}

.tech-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.features-section,
.tech-section {
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
  color: white;
}

.section-header h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  color: white;
  transition: transform 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.feature-card:hover {
  transform: translateY(-10px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.stats-section {
  background: rgba(0, 0, 0, 0.2);
  padding: 3rem 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.stat-item {
  text-align: center;
  color: white;
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  color: #FFD700;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.1rem;
  opacity: 0.8;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.tech-category {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.tech-category h3 {
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-size: 0.9rem;
  backdrop-filter: blur(5px);
}

.cta-section {
  padding: 5rem 2rem;
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
}

.cta-content {
  max-width: 600px;
  margin: 0 auto;
  color: white;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.8;
}

.btn-large {
  padding: 1rem 3rem;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .hero-section {
    flex-direction: column;
    text-align: center;
    gap: 2rem;
    padding: 1rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .features-grid,
  .tech-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero-buttons {
    justify-content: center;
  }
}
</style>