<script setup>
import { ref, reactive, computed } from 'vue'

const activeTab = ref('about')

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  budget: '',
  timeline: '',
  projectType: ''
})

const formErrors = ref({})
const isSubmitting = ref(false)
const submitSuccess = ref(false)

const skills = ref([
  { name: 'Vue.js', level: 95, category: 'frontend' },
  { name: 'Three.js', level: 90, category: 'frontend' },
  { name: 'JavaScript/TypeScript', level: 95, category: 'frontend' },
  { name: 'HTML/CSS', level: 98, category: 'frontend' },
  { name: 'WebGL/GLSL', level: 85, category: 'frontend' },
  { name: 'React', level: 80, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Express', level: 80, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'backend' },
  { name: 'MySQL', level: 80, category: 'backend' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Vite/Webpack', level: 85, category: 'tools' },
  { name: 'Figma', level: 75, category: 'design' },
  { name: 'Blender', level: 60, category: 'design' }
])

const socialLinks = ref([
  { name: 'GitHub', icon: '🐙', url: 'https://github.com', color: '#333' },
  { name: 'Email', icon: '📧', url: 'mailto:contact@my3dweb.com', color: '#EA4335' },
  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com', color: '#0077B5' },
  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com', color: '#1DA1F2' },
  { name: 'Discord', icon: '💬', url: 'https://discord.com', color: '#5865F2' },
  { name: 'Dribbble', icon: '🎨', url: 'https://dribbble.com', color: '#EA4C89' }
])

const experiences = ref([
  {
    title: '前端开发工程师',
    company: '科技创新公司',
    period: '2022 - 现在',
    description: '负责企业级Web应用的前端开发，专注于Vue.js生态系统和3D可视化技术。',
    achievements: [
      '构建了基于Vue3的组件库，提升开发效率40%',
      '开发了Three.js可视化平台，服务超过10万用户',
      '优化前端性能，页面加载速度提升60%'
    ]
  },
  {
    title: '全栈开发实习生',
    company: '互联网初创公司',
    period: '2021 - 2022',
    description: '参与产品从0到1的开发过程，负责前后端功能实现和产品优化。',
    achievements: [
      '独立完成用户管理系统的前后端开发',
      '实现了实时通讯功能和数据可视化模块',
      '参与产品架构设计和技术选型'
    ]
  }
])

const services = ref([
  {
    title: '网站开发',
    icon: '🌐',
    description: '响应式网站、单页应用、企业官网等各类Web项目开发',
    features: ['Vue.js/React开发', '响应式设计', 'SEO优化', '性能优化']
  },
  {
    title: '3D可视化',
    icon: '🎯',
    description: '基于Three.js的3D场景、数据可视化、交互式体验开发',
    features: ['Three.js场景', 'WebGL着色器', '3D动画', '交互设计']
  },
  {
    title: '技术咨询',
    icon: '💡',
    description: '前端架构设计、技术选型建议、代码审查和团队培训',
    features: ['架构设计', '技术选型', '代码审查', '团队培训']
  },
  {
    title: '项目维护',
    icon: '🔧',
    description: '现有项目的维护、功能升级、性能优化和Bug修复',
    features: ['功能升级', '性能优化', 'Bug修复', '技术迁移']
  }
])

const validateForm = () => {
  const errors = {}

  if (!form.name.trim()) errors.name = '请输入您的姓名'
  if (!form.email.trim()) errors.email = '请输入邮箱地址'
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = '请输入有效的邮箱地址'
  if (!form.subject.trim()) errors.subject = '请输入邮件主题'
  if (!form.message.trim()) errors.message = '请输入消息内容'

  formErrors.value = errors
  return Object.keys(errors).length === 0
}

const submitForm = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  // 模拟表单提交
  setTimeout(() => {
    isSubmitting.value = false
    submitSuccess.value = true
    // 重置表单
    Object.keys(form).forEach(key => form[key] = '')

    setTimeout(() => {
      submitSuccess.value = false
    }, 3000)
  }, 2000)
}

const filteredSkills = computed(() => {
  return skills.value
})

const getSkillColor = (level) => {
  if (level >= 90) return '#4CAF50'
  if (level >= 80) return '#FF9800'
  if (level >= 70) return '#2196F3'
  return '#9E9E9E'
}
</script>

<template>
  <div class="about-container">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="profile-card">
          <div class="profile-avatar">
            <div class="avatar-placeholder">👨‍💻</div>
            <div class="status-indicator"></div>
          </div>
          <h1 class="profile-name">My3DWeb 开发者</h1>
          <p class="profile-title">前端工程师 & 3D技术专家</p>
          <p class="profile-location">📍 中国 • 远程工作</p>

          <div class="profile-stats">
            <div class="stat">
              <div class="stat-value">3+</div>
              <div class="stat-label">年经验</div>
            </div>
            <div class="stat">
              <div class="stat-value">50+</div>
              <div class="stat-label">项目数</div>
            </div>
            <div class="stat">
              <div class="stat-value">100%</div>
              <div class="stat-label">满意度</div>
            </div>
          </div>
        </div>

        <div class="hero-text">
          <h2 class="hero-title">创造令人惊艳的数字体验</h2>
          <p class="hero-description">
            专注于前端开发和3D技术，致力于将创意想法转化为高质量的Web应用。
            擅长Vue.js、Three.js、WebGL等现代技术栈，具备丰富的项目经验和深厚的技术功底。
          </p>
          <div class="hero-buttons">
            <button @click="activeTab = 'contact'" class="btn btn-primary">开始合作</button>
            <a href="/blog" class="btn btn-secondary">查看作品</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation Tabs -->
    <section class="tabs-section">
      <div class="tabs-container">
        <button
          v-for="tab in [
            { id: 'about', name: '关于我', icon: '👤' },
            { id: 'skills', name: '技能', icon: '⚡' },
            { id: 'experience', name: '经历', icon: '💼' },
            { id: 'services', name: '服务', icon: '🚀' },
            { id: 'contact', name: '联系', icon: '📞' }
          ]"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="['tab-btn', { active: activeTab === tab.id }]"
        >
          <span class="tab-icon">{{ tab.icon }}</span>
          <span class="tab-name">{{ tab.name }}</span>
        </button>
      </div>
    </section>

    <!-- Tab Content -->
    <section class="content-section">
      <!-- About Tab -->
      <div v-show="activeTab === 'about'" class="tab-content">
        <div class="about-content">
          <h2>个人简介</h2>
          <div class="about-text">
            <p>
              我是一名充满热情的前端开发工程师，专注于创建优美且功能强大的Web应用。
              在过去的几年中，我深入研究了Vue.js生态系统和3D Web技术，积累了丰富的项目经验。
            </p>
            <p>
              我相信技术应该服务于创意，通过代码来实现设计师和产品经理的愿景。
              无论是构建响应式网站、开发复杂的单页应用，还是创建沉浸式的3D体验，
              我都致力于交付高质量、高性能的解决方案。
            </p>
            <p>
              除了技术开发，我也热衷于技术分享和开源贡献。通过博客文章、开源项目和技术演讲，
              我希望能够帮助更多的开发者掌握现代Web技术，推动整个技术社区的发展。
            </p>
          </div>

          <div class="achievements">
            <h3>主要成就</h3>
            <div class="achievement-grid">
              <div class="achievement-card">
                <div class="achievement-icon">🏆</div>
                <h4>技术专家</h4>
                <p>精通Vue3、Three.js、WebGL等前沿技术</p>
              </div>
              <div class="achievement-card">
                <div class="achievement-icon">🌟</div>
                <h4>项目领导</h4>
                <p>独立完成多个大型Web应用项目</p>
              </div>
              <div class="achievement-card">
                <div class="achievement-icon">📚</div>
                <h4>技术分享</h4>
                <p>发布多篇技术文章，获得社区认可</p>
              </div>
              <div class="achievement-card">
                <div class="achievement-icon">🤝</div>
                <h4>团队协作</h4>
                <p>具备良好的沟通能力和团队合作精神</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills Tab -->
      <div v-show="activeTab === 'skills'" class="tab-content">
        <div class="skills-content">
          <h2>技能专长</h2>
          <div class="skills-grid">
            <div
              v-for="skill in filteredSkills"
              :key="skill.name"
              class="skill-card"
            >
              <div class="skill-header">
                <h4 class="skill-name">{{ skill.name }}</h4>
                <span class="skill-percentage">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div
                  class="skill-progress"
                  :style="{
                    width: skill.level + '%',
                    backgroundColor: getSkillColor(skill.level)
                  }"
                ></div>
              </div>
              <div class="skill-category">{{ skill.category }}</div>
            </div>
          </div>

          <div class="skill-categories">
            <h3>技术栈分类</h3>
            <div class="category-grid">
              <div class="category-card">
                <h4>前端开发</h4>
                <p>Vue.js, React, TypeScript, HTML/CSS, WebGL等现代前端技术</p>
              </div>
              <div class="category-card">
                <h4>后端开发</h4>
                <p>Node.js, Express, MongoDB, MySQL等服务端技术</p>
              </div>
              <div class="category-card">
                <h4>开发工具</h4>
                <p>Git, Docker, Vite, Webpack等开发和部署工具</p>
              </div>
              <div class="category-card">
                <h4>设计工具</h4>
                <p>Figma, Blender等设计和3D建模工具</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Experience Tab -->
      <div v-show="activeTab === 'experience'" class="tab-content">
        <div class="experience-content">
          <h2>工作经历</h2>
          <div class="timeline">
            <div v-for="exp in experiences" :key="exp.title" class="timeline-item">
              <div class="timeline-dot"></div>
              <div class="timeline-content">
                <div class="exp-header">
                  <h3 class="exp-title">{{ exp.title }}</h3>
                  <div class="exp-meta">
                    <span class="exp-company">{{ exp.company }}</span>
                    <span class="exp-period">{{ exp.period }}</span>
                  </div>
                </div>
                <p class="exp-description">{{ exp.description }}</p>
                <div class="achievements-list">
                  <h4>主要成就：</h4>
                  <ul>
                    <li v-for="achievement in exp.achievements" :key="achievement">
                      {{ achievement }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="education">
            <h3>教育背景</h3>
            <div class="education-card">
              <div class="education-icon">🎓</div>
              <div class="education-content">
                <h4>计算机科学与技术 学士</h4>
                <p class="education-school">某知名大学</p>
                <p class="education-period">2018 - 2022</p>
                <p class="education-description">
                  主修计算机科学与技术，重点学习了数据结构、算法、计算机图形学等核心课程。
                  毕业设计为基于WebGL的3D可视化系统，获得优秀评级。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Services Tab -->
      <div v-show="activeTab === 'services'" class="tab-content">
        <div class="services-content">
          <h2>专业服务</h2>
          <div class="services-grid">
            <div v-for="service in services" :key="service.title" class="service-card">
              <div class="service-icon">{{ service.icon }}</div>
              <h3 class="service-title">{{ service.title }}</h3>
              <p class="service-description">{{ service.description }}</p>
              <ul class="service-features">
                <li v-for="feature in service.features" :key="feature">
                  ✓ {{ feature }}
                </li>
              </ul>
              <button class="service-btn">了解详情</button>
            </div>
          </div>

          <div class="process-section">
            <h3>工作流程</h3>
            <div class="process-steps">
              <div class="step">
                <div class="step-number">1</div>
                <h4>需求分析</h4>
                <p>深入了解项目需求，制定技术方案</p>
              </div>
              <div class="step">
                <div class="step-number">2</div>
                <h4>设计开发</h4>
                <p>按照最佳实践进行设计和开发</p>
              </div>
              <div class="step">
                <div class="step-number">3</div>
                <h4>测试优化</h4>
                <p>全面测试，性能优化，确保质量</p>
              </div>
              <div class="step">
                <div class="step-number">4</div>
                <h4>部署维护</h4>
                <p>部署上线，提供后续维护支持</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Tab -->
      <div v-show="activeTab === 'contact'" class="tab-content">
        <div class="contact-content">
          <h2>联系方式</h2>
          <div class="contact-layout">
            <div class="contact-info">
              <h3>联系信息</h3>
              <div class="contact-item">
                <div class="contact-icon">📧</div>
                <div class="contact-details">
                  <h4>邮箱</h4>
                  <p>contact@my3dweb.com</p>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">📱</div>
                <div class="contact-details">
                  <h4>响应时间</h4>
                  <p>24小时内回复</p>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-icon">🌍</div>
                <div class="contact-details">
                  <h4>工作方式</h4>
                  <p>远程 / 现场</p>
                </div>
              </div>

              <div class="social-links">
                <h4>社交媒体</h4>
                <div class="social-grid">
                  <a
                    v-for="social in socialLinks"
                    :key="social.name"
                    :href="social.url"
                    class="social-link"
                    target="_blank"
                  >
                    <span class="social-icon">{{ social.icon }}</span>
                    <span class="social-name">{{ social.name }}</span>
                  </a>
                </div>
              </div>
            </div>

            <div class="contact-form">
              <h3>项目咨询</h3>
              <form @submit.prevent="submitForm">
                <div class="form-row">
                  <div class="form-group">
                    <label>姓名 *</label>
                    <input
                      v-model="form.name"
                      type="text"
                      :class="{ error: formErrors.name }"
                    >
                    <span v-if="formErrors.name" class="error-text">{{ formErrors.name }}</span>
                  </div>
                  <div class="form-group">
                    <label>邮箱 *</label>
                    <input
                      v-model="form.email"
                      type="email"
                      :class="{ error: formErrors.email }"
                    >
                    <span v-if="formErrors.email" class="error-text">{{ formErrors.email }}</span>
                  </div>
                </div>

                <div class="form-group">
                  <label>项目类型</label>
                  <select v-model="form.projectType">
                    <option value="">请选择项目类型</option>
                    <option value="website">网站开发</option>
                    <option value="webapp">Web应用</option>
                    <option value="3d">3D可视化</option>
                    <option value="consultation">技术咨询</option>
                    <option value="maintenance">项目维护</option>
                  </select>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label>预算范围</label>
                    <select v-model="form.budget">
                      <option value="">请选择预算范围</option>
                      <option value="5k-10k">5K - 10K</option>
                      <option value="10k-20k">10K - 20K</option>
                      <option value="20k-50k">20K - 50K</option>
                      <option value="50k+">50K+</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>项目时间</label>
                    <select v-model="form.timeline">
                      <option value="">预期完成时间</option>
                      <option value="1month">1个月内</option>
                      <option value="3months">3个月内</option>
                      <option value="6months">6个月内</option>
                      <option value="6months+">6个月以上</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label>邮件主题 *</label>
                  <input
                    v-model="form.subject"
                    type="text"
                    :class="{ error: formErrors.subject }"
                  >
                  <span v-if="formErrors.subject" class="error-text">{{ formErrors.subject }}</span>
                </div>

                <div class="form-group">
                  <label>项目描述 *</label>
                  <textarea
                    v-model="form.message"
                    rows="6"
                    placeholder="请详细描述您的项目需求、目标用户、功能要求等..."
                    :class="{ error: formErrors.message }"
                  ></textarea>
                  <span v-if="formErrors.message" class="error-text">{{ formErrors.message }}</span>
                </div>

                <button
                  type="submit"
                  class="submit-btn"
                  :disabled="isSubmitting"
                >
                  <span v-if="isSubmitting">发送中...</span>
                  <span v-else>发送消息</span>
                </button>

                <div v-if="submitSuccess" class="success-message">
                  ✅ 消息发送成功！我会在24小时内回复您。
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.hero-section {
  padding: 6rem 2rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-content {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 4rem;
  align-items: center;
}

.profile-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.2);
}

.profile-avatar {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  border: 4px solid #FFD700;
}

.status-indicator {
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 20px;
  height: 20px;
  background: #4CAF50;
  border-radius: 50%;
  border: 3px solid white;
}

.profile-name {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.profile-title {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0.5rem;
}

.profile-location {
  opacity: 0.8;
  margin-bottom: 2rem;
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FFD700;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

.hero-text {
  padding-left: 2rem;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-primary {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
}

.btn-secondary {
  background: rgba(255,255,255,0.1);
  color: white;
  border: 2px solid rgba(255,255,255,0.3);
  display: inline-block;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.tabs-section {
  background: rgba(0,0,0,0.3);
  padding: 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.tabs-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  border-radius: 50px;
  border: 2px solid rgba(255,255,255,0.3);
  background: transparent;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
}

.tab-btn:hover,
.tab-btn.active {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.5);
  transform: translateY(-2px);
}

.content-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.tab-content {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.about-content h2,
.skills-content h2,
.experience-content h2,
.services-content h2,
.contact-content h2 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
}

.about-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  opacity: 0.9;
}

.achievements {
  margin-top: 3rem;
}

.achievements h3 {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  text-align: center;
}

.achievement-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.achievement-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.2);
  transition: transform 0.3s ease;
}

.achievement-card:hover {
  transform: translateY(-5px);
}

.achievement-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.skill-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  padding: 1.5rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.skill-name {
  font-size: 1.1rem;
  margin: 0;
}

.skill-percentage {
  font-weight: bold;
  font-size: 1rem;
}

.skill-bar {
  height: 8px;
  background: rgba(255,255,255,0.2);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.skill-progress {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s ease;
}

.skill-category {
  font-size: 0.9rem;
  opacity: 0.8;
  text-transform: capitalize;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.category-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.category-card h4 {
  margin-bottom: 1rem;
  color: #FFD700;
}

.timeline {
  position: relative;
  padding-left: 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #FFD700, #FFA500);
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  padding-left: 3rem;
}

.timeline-dot {
  position: absolute;
  left: -1rem;
  top: 1rem;
  width: 2rem;
  height: 2rem;
  background: #FFD700;
  border-radius: 50%;
  border: 4px solid rgba(255,255,255,0.1);
}

.timeline-content {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.exp-header {
  margin-bottom: 1rem;
}

.exp-title {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.exp-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.9rem;
  opacity: 0.8;
}

.exp-company {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
}

.achievements-list ul {
  list-style: none;
  padding: 0;
}

.achievements-list li {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.education {
  margin-top: 3rem;
}

.education-card {
  display: flex;
  gap: 2rem;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.education-icon {
  font-size: 3rem;
  flex-shrink: 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.service-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.2);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.service-features {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
  text-align: left;
}

.service-features li {
  padding: 0.5rem 0;
  opacity: 0.9;
}

.service-btn {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.process-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.step {
  text-align: center;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.step-number {
  width: 60px;
  height: 60px;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto 1rem;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
}

.contact-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  background: rgba(255,255,255,0.1);
  padding: 1.5rem;
  border-radius: 10px;
}

.contact-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.social-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  text-decoration: none;
  color: white;
  transition: transform 0.3s ease;
}

.social-link:hover {
  transform: translateY(-2px);
}

.contact-form {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255,255,255,0.2);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.1);
  color: white;
  font-size: 1rem;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: rgba(255,255,255,0.7);
}

.form-group input.error,
.form-group textarea.error {
  border-color: #FF6B6B;
}

.error-text {
  color: #FF6B6B;
  font-size: 0.9rem;
  margin-top: 0.5rem;
  display: block;
}

.submit-btn {
  width: 100%;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.success-message {
  background: #4CAF50;
  color: white;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  text-align: center;
}

@media (max-width: 1024px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .hero-text {
    padding-left: 0;
  }

  .contact-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .tabs-container {
    gap: 0.5rem;
  }

  .tab-btn {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .achievement-grid,
  .category-grid,
  .services-grid,
  .process-steps {
    grid-template-columns: 1fr;
  }

  .social-grid {
    grid-template-columns: 1fr;
  }

  .education-card {
    flex-direction: column;
    text-align: center;
  }
}
</style>