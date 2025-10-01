<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'

const selectedYear = ref('all')
const selectedType = ref('all')

const years = ref(['all', '2024', '2023', '2022'])
const eventTypes = ref([
  { id: 'all', name: '全部', icon: '📋', count: 24 },
  { id: 'project', name: '项目', icon: '🚀', count: 8 },
  { id: 'learning', name: '学习', icon: '📚', count: 6 },
  { id: 'milestone', name: '里程碑', icon: '🏆', count: 5 },
  { id: 'tech', name: '技术探索', icon: '⚡', count: 3 },
  { id: 'personal', name: '个人', icon: '👤', count: 2 }
])

const timelineEvents = ref([
  {
    id: 1,
    title: '开始构建My3DWeb个人网站',
    description: '启动基于Vue3 + Three.js的个人作品集网站项目，规划整体架构和功能模块。',
    date: '2024-03-20',
    type: 'project',
    importance: 'high',
    tags: ['Vue3', 'Three.js', '个人网站'],
    details: '制定了详细的开发计划，包括前端框架选择、3D场景设计、内容管理系统等核心功能。',
    link: '/blog/my3dweb-development'
  },
  {
    id: 2,
    title: '完成WebGL高级渲染技术课程',
    description: '深入学习WebGL管线、着色器编程、光照模型等高级图形学技术。',
    date: '2024-03-15',
    type: 'learning',
    importance: 'high',
    tags: ['WebGL', 'GLSL', '图形学'],
    details: '掌握了顶点着色器、片段着色器的编写，理解了现代图形渲染管线的工作原理。',
    certificate: 'WebGL Advanced Certification'
  },
  {
    id: 3,
    title: '发布Three.js粒子系统教程',
    description: '编写并发布了关于Three.js粒子系统的详细教程，获得社区好评。',
    date: '2024-03-10',
    type: 'milestone',
    importance: 'medium',
    tags: ['Three.js', '教程', '粒子系统'],
    details: '教程涵盖了从基础粒子创建到高级动画效果的完整实现过程。',
    views: 5200,
    likes: 186
  },
  {
    id: 4,
    title: '加入开源项目Vue3D',
    description: '开始为Vue3D开源项目贡献代码，主要负责组件库的开发和维护。',
    date: '2024-03-05',
    type: 'project',
    importance: 'high',
    tags: ['开源', 'Vue3', '组件库'],
    details: '参与开发了多个核心3D组件，提升了项目的易用性和性能。',
    contributions: 23
  },
  {
    id: 5,
    title: '完成Node.js全栈项目实战',
    description: '使用Node.js + Express + MongoDB构建了完整的博客系统。',
    date: '2024-02-28',
    type: 'project',
    importance: 'medium',
    tags: ['Node.js', 'Express', 'MongoDB'],
    details: '实现了用户认证、文章管理、评论系统等核心功能。',
    github: 'https://github.com/username/blog-system'
  },
  {
    id: 6,
    title: '获得前端开发认证',
    description: '通过了高级前端开发工程师认证考试，验证了专业技能水平。',
    date: '2024-02-20',
    type: 'milestone',
    importance: 'high',
    tags: ['认证', '前端开发', '技能提升'],
    details: '考试涵盖了JavaScript高级特性、框架应用、性能优化等多个方面。',
    score: '95分'
  },
  {
    id: 7,
    title: '学习TypeScript高级类型系统',
    description: '深入研究TypeScript的高级类型特性和最佳实践。',
    date: '2024-02-15',
    type: 'learning',
    importance: 'medium',
    tags: ['TypeScript', '类型系统', '高级特性'],
    details: '掌握了泛型、条件类型、映射类型等高级概念。'
  },
  {
    id: 8,
    title: '发布个人技术博客',
    description: '正式启动个人技术博客，分享前端开发和3D技术相关内容。',
    date: '2024-02-10',
    type: 'milestone',
    importance: 'high',
    tags: ['博客', '技术分享', '个人品牌'],
    details: '制定了内容发布计划，专注于前端技术和3D开发领域。',
    posts: 12
  },
  {
    id: 9,
    title: '参加Three.js技术大会',
    description: '参加了国际Three.js开发者大会，学习最新技术趋势。',
    date: '2024-01-25',
    type: 'learning',
    importance: 'medium',
    tags: ['Three.js', '技术大会', '学习'],
    details: '聆听了多场技术演讲，了解了WebGPU等前沿技术。'
  },
  {
    id: 10,
    title: '完成React到Vue3的技术栈迁移',
    description: '成功将主要技术栈从React迁移到Vue3，提升开发效率。',
    date: '2024-01-20',
    type: 'tech',
    importance: 'medium',
    tags: ['Vue3', 'React', '技术迁移'],
    details: '深入对比了两个框架的特点，选择了更适合个人项目的Vue3。'
  },
  {
    id: 11,
    title: '开始学习Blender 3D建模',
    description: '开始学习专业的3D建模软件Blender，提升3D内容创作能力。',
    date: '2023-12-15',
    type: 'learning',
    importance: 'low',
    tags: ['Blender', '3D建模', '设计'],
    details: '学习了基础建模、材质制作、动画制作等技能。'
  },
  {
    id: 12,
    title: '发布第一个开源Three.js插件',
    description: '开发并发布了用于Three.js的粒子效果插件。',
    date: '2023-12-01',
    type: 'milestone',
    importance: 'high',
    tags: ['开源', 'Three.js', '插件开发'],
    details: '插件提供了多种预设粒子效果，简化了Three.js项目的开发。',
    downloads: 1200,
    stars: 45
  }
])

const filteredEvents = computed(() => {
  let filtered = timelineEvents.value

  if (selectedYear.value !== 'all') {
    filtered = filtered.filter(event =>
      event.date.startsWith(selectedYear.value)
    )
  }

  if (selectedType.value !== 'all') {
    filtered = filtered.filter(event => event.type === selectedType.value)
  }

  return filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
})

const groupedEvents = computed(() => {
  const groups = {}
  filteredEvents.value.forEach(event => {
    const year = event.date.slice(0, 4)
    if (!groups[year]) {
      groups[year] = []
    }
    groups[year].push(event)
  })
  return groups
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getTypeIcon = (type) => {
  const typeObj = eventTypes.value.find(t => t.id === type)
  return typeObj ? typeObj.icon : '📋'
}

const getImportanceClass = (importance) => {
  return `importance-${importance}`
}

const animateItems = () => {
  nextTick(() => {
    const timelineItems = document.querySelectorAll('.timeline-item')
    timelineItems.forEach((item, index) => {
      // 先移除动画类，确保重新触发
      item.classList.remove('animate-in')
      setTimeout(() => {
        item.classList.add('animate-in')
      }, index * 150)
    })
  })
}

onMounted(() => {
  animateItems()
})

// 监听过滤条件变化，重新触发动画
watch([selectedYear, selectedType], () => {
  animateItems()
})
</script>

<template>
  <div class="log-container">
    <!-- Header Section -->
    <section class="log-header">
      <div class="header-content">
        <h1 class="log-title">成长日志</h1>
        <p class="log-subtitle">记录技术成长路径和重要里程碑</p>

        <!-- Filters -->
        <div class="filters">
          <div class="year-filter">
            <label>年份：</label>
            <select v-model="selectedYear" class="filter-select">
              <option v-for="year in years" :key="year" :value="year">
                {{ year === 'all' ? '全部' : year }}
              </option>
            </select>
          </div>

          <div class="type-filter">
            <label>类型：</label>
            <div class="type-buttons">
              <button
                v-for="type in eventTypes"
                :key="type.id"
                @click="selectedType = type.id"
                :class="['type-btn', { active: selectedType === type.id }]"
              >
                <span class="type-icon">{{ type.icon }}</span>
                <span class="type-name">{{ type.name }}</span>
                <span class="type-count">({{ type.count }})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="stats-section">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">📈</div>
          <div class="stat-value">{{ filteredEvents.length }}</div>
          <div class="stat-label">总事件数</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🚀</div>
          <div class="stat-value">{{ eventTypes.find(t => t.id === 'project')?.count || 0 }}</div>
          <div class="stat-label">项目数量</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏆</div>
          <div class="stat-value">{{ eventTypes.find(t => t.id === 'milestone')?.count || 0 }}</div>
          <div class="stat-label">里程碑</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📚</div>
          <div class="stat-value">{{ eventTypes.find(t => t.id === 'learning')?.count || 0 }}</div>
          <div class="stat-label">学习记录</div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="timeline-section">
      <div class="timeline-container">
        <div v-for="(events, year) in groupedEvents" :key="year" class="year-group">
          <div class="year-header">
            <h2 class="year-title">{{ year }}</h2>
            <div class="year-count">{{ events.length }} 个事件</div>
          </div>

          <div class="timeline">
            <div class="timeline-line"></div>

            <div
              v-for="(event, index) in events"
              :key="event.id"
              :class="['timeline-item', getImportanceClass(event.importance)]"
            >
              <div class="timeline-dot">
                <span class="dot-icon">{{ getTypeIcon(event.type) }}</span>
              </div>

              <div class="timeline-content">
                <div class="event-card">
                  <div class="event-header">
                    <div class="event-meta">
                      <span class="event-date">{{ formatDate(event.date) }}</span>
                      <span class="event-type">{{ eventTypes.find(t => t.id === event.type)?.name }}</span>
                    </div>
                    <div class="importance-indicator"></div>
                  </div>

                  <h3 class="event-title">{{ event.title }}</h3>
                  <p class="event-description">{{ event.description }}</p>

                  <div class="event-details" v-if="event.details">
                    <p>{{ event.details }}</p>
                  </div>

                  <!-- Event Metrics -->
                  <div class="event-metrics" v-if="event.views || event.likes || event.downloads || event.stars || event.contributions">
                    <div v-if="event.views" class="metric">
                      <span class="metric-icon">👁️</span>
                      <span class="metric-value">{{ event.views }} 浏览</span>
                    </div>
                    <div v-if="event.likes" class="metric">
                      <span class="metric-icon">❤️</span>
                      <span class="metric-value">{{ event.likes }} 点赞</span>
                    </div>
                    <div v-if="event.downloads" class="metric">
                      <span class="metric-icon">⬇️</span>
                      <span class="metric-value">{{ event.downloads }} 下载</span>
                    </div>
                    <div v-if="event.stars" class="metric">
                      <span class="metric-icon">⭐</span>
                      <span class="metric-value">{{ event.stars }} 星标</span>
                    </div>
                    <div v-if="event.contributions" class="metric">
                      <span class="metric-icon">💻</span>
                      <span class="metric-value">{{ event.contributions }} 贡献</span>
                    </div>
                  </div>

                  <!-- Tags -->
                  <div class="event-tags">
                    <span v-for="tag in event.tags" :key="tag" class="tag">
                      {{ tag }}
                    </span>
                  </div>

                  <!-- Action Buttons -->
                  <div class="event-actions" v-if="event.link || event.github">
                    <a v-if="event.link" :href="event.link" class="action-btn primary">
                      查看详情
                    </a>
                    <a v-if="event.github" :href="event.github" class="action-btn secondary" target="_blank">
                      查看代码
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Summary Section -->
    <section class="summary-section">
      <div class="summary-content">
        <h2>成长总结</h2>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>技术栈演进</h3>
            <p>从传统的前端开发逐步扩展到3D图形学领域，掌握了Vue3、Three.js、WebGL等现代技术栈。</p>
          </div>
          <div class="summary-card">
            <h3>项目经验</h3>
            <p>参与了多个开源项目，积累了丰富的实战经验，提升了代码质量和协作能力。</p>
          </div>
          <div class="summary-card">
            <h3>学习方法</h3>
            <p>坚持理论与实践相结合，通过项目驱动学习，不断挑战新技术和复杂问题。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.log-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #2D1B69 0%, #11998E 100%);
  color: white;
}

.log-header {
  padding: 6rem 2rem 4rem;
  text-align: center;
  background: rgba(0,0,0,0.3);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.log-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.log-subtitle {
  font-size: 1.3rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.filters {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
}

.year-filter {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.filter-select {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: none;
  background: rgba(255,255,255,0.1);
  color: white;
  backdrop-filter: blur(10px);
}

.type-filter {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.type-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.type-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  border: 2px solid rgba(255,255,255,0.3);
  background: transparent;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.type-btn:hover,
.type-btn.active {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.5);
  transform: translateY(-2px);
}

.type-count {
  opacity: 0.7;
  font-size: 0.8rem;
}

.stats-section {
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.2);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #FFD700;
  margin-bottom: 0.5rem;
}

.stat-label {
  opacity: 0.8;
}

.timeline-section {
  padding: 4rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.year-group {
  margin-bottom: 4rem;
}

.year-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(255,255,255,0.3);
}

.year-title {
  font-size: 2rem;
  font-weight: bold;
}

.year-count {
  opacity: 0.8;
  font-size: 1rem;
}

.timeline {
  position: relative;
}

.timeline-line {
  position: absolute;
  left: 2rem;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #FFD700, #FFA500);
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  padding-left: 6rem;
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.6s ease;
}

.timeline-item.animate-in {
  opacity: 1;
  transform: translateX(0);
}

.timeline-dot {
  position: absolute;
  left: 1rem;
  top: 1rem;
  width: 4rem;
  height: 4rem;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #FFD700;
  z-index: 2;
}

.dot-icon {
  font-size: 1.5rem;
}

.timeline-content {
  flex: 1;
}

.event-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
  transition: all 0.3s ease;
}

.event-card:hover {
  transform: translateX(10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.event-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.event-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.9rem;
  opacity: 0.8;
}

.event-date {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
}

.event-type {
  background: rgba(255,215,0,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
}

.importance-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.importance-high .importance-indicator {
  background: #FF6B6B;
  box-shadow: 0 0 10px #FF6B6B;
}

.importance-medium .importance-indicator {
  background: #FFD700;
  box-shadow: 0 0 10px #FFD700;
}

.importance-low .importance-indicator {
  background: #4ECDC4;
  box-shadow: 0 0 10px #4ECDC4;
}

.event-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  line-height: 1.4;
}

.event-description {
  margin-bottom: 1rem;
  line-height: 1.6;
  opacity: 0.9;
}

.event-details {
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: rgba(0,0,0,0.2);
  border-radius: 8px;
  border-left: 4px solid #FFD700;
  font-size: 0.9rem;
  line-height: 1.5;
}

.event-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.metric {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255,255,255,0.1);
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.9rem;
}

.event-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.tag {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

.event-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.action-btn {
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-block;
  font-size: 0.9rem;
}

.action-btn.primary {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
}

.action-btn.secondary {
  background: rgba(255,255,255,0.1);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
}

.action-btn:hover {
  transform: translateY(-2px);
}

.summary-section {
  background: rgba(0,0,0,0.4);
  padding: 4rem 2rem;
}

.summary-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.summary-content h2 {
  font-size: 2.5rem;
  margin-bottom: 3rem;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.summary-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.summary-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #FFD700;
}

.summary-card p {
  line-height: 1.6;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .log-title {
    font-size: 2.5rem;
  }

  .filters {
    gap: 1rem;
  }

  .type-buttons {
    gap: 0.5rem;
  }

  .type-btn {
    font-size: 0.8rem;
    padding: 0.4rem 0.8rem;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .timeline-item {
    padding-left: 4rem;
  }

  .timeline-dot {
    width: 3rem;
    height: 3rem;
    left: 0.5rem;
  }

  .timeline-line {
    left: 1.5rem;
  }

  .year-header {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .event-header {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }

  .event-actions {
    justify-content: center;
  }

  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>