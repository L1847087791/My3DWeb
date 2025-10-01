<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'

const searchQuery = ref('')
const selectedCategory = ref('all')
const currentPage = ref(1)
const postsPerPage = 6

const categories = ref([
  { id: 'all', name: '全部', count: 12 },
  { id: 'frontend', name: '前端开发', count: 5 },
  { id: 'threejs', name: 'Three.js', count: 3 },
  { id: 'vue', name: 'Vue.js', count: 2 },
  { id: 'tutorial', name: '教程', count: 2 }
])

const blogPosts = ref([
  {
    id: 1,
    title: 'Vue3 + Three.js 构建沉浸式3D网站',
    excerpt: '深入探讨如何将Vue3与Three.js结合，创建令人惊艳的3D交互体验。从基础配置到高级动画效果，一步步构建现代化的3D网站。',
    content: '详细介绍Vue3组合式API与Three.js的最佳实践...',
    author: 'My3DWeb',
    date: '2024-03-15',
    category: 'threejs',
    tags: ['Vue3', 'Three.js', 'WebGL', '3D'],
    readTime: '8 分钟',
    featured: true,
    image: '/api/placeholder/400/240'
  },
  {
    id: 2,
    title: '现代前端开发工具链配置指南',
    excerpt: '从Vite到ESLint，从TypeScript到Tailwind CSS，全面配置现代前端开发环境。提升开发效率，规范代码质量。',
    content: '详细配置现代前端开发工具链...',
    author: 'My3DWeb',
    date: '2024-03-10',
    category: 'frontend',
    tags: ['Vite', 'ESLint', 'TypeScript', 'Tailwind'],
    readTime: '12 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 3,
    title: 'WebGL着色器编程入门',
    excerpt: '从零开始学习GLSL语言，理解顶点着色器和片段着色器的工作原理。掌握基础的图形渲染管线知识。',
    content: '深入讲解WebGL着色器编程...',
    author: 'My3DWeb',
    date: '2024-03-05',
    category: 'threejs',
    tags: ['WebGL', 'GLSL', '着色器', '图形学'],
    readTime: '15 分钟',
    featured: true,
    image: '/api/placeholder/400/240'
  },
  {
    id: 4,
    title: 'Vue3响应式系统深度解析',
    excerpt: '深入理解Vue3的响应式系统，从Proxy到effect，从ref到reactive，全面解析Vue3响应式原理。',
    content: '详细分析Vue3响应式系统...',
    author: 'My3DWeb',
    date: '2024-02-28',
    category: 'vue',
    tags: ['Vue3', 'Proxy', 'Reactivity', '源码'],
    readTime: '20 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 5,
    title: '打造高性能的Three.js场景',
    excerpt: '优化Three.js性能的实用技巧：LOD管理、纹理压缩、几何体合并、实例化渲染等高级技术。',
    content: '性能优化最佳实践...',
    author: 'My3DWeb',
    date: '2024-02-20',
    category: 'threejs',
    tags: ['Three.js', '性能优化', 'LOD', '实例化'],
    readTime: '10 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 6,
    title: 'CSS Grid与Flexbox布局完全指南',
    excerpt: '掌握现代CSS布局技术，从基础概念到实际应用，构建响应式网页布局的最佳实践。',
    content: 'CSS布局技术详解...',
    author: 'My3DWeb',
    date: '2024-02-15',
    category: 'frontend',
    tags: ['CSS', 'Grid', 'Flexbox', '响应式'],
    readTime: '18 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 7,
    title: 'JavaScript ES2024 新特性详解',
    excerpt: '探索JavaScript最新特性：Array.prototype.with、Set.prototype.union等新API的使用方法和应用场景。',
    content: 'ES2024新特性介绍...',
    author: 'My3DWeb',
    date: '2024-02-10',
    category: 'frontend',
    tags: ['JavaScript', 'ES2024', '新特性', 'API'],
    readTime: '12 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 8,
    title: 'Node.js全栈开发实战',
    excerpt: '使用Node.js构建完整的全栈应用，包括Express后端API、MongoDB数据库、JWT认证等核心功能。',
    content: 'Node.js全栈开发教程...',
    author: 'My3DWeb',
    date: '2024-02-05',
    category: 'tutorial',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    readTime: '25 分钟',
    featured: true,
    image: '/api/placeholder/400/240'
  },
  {
    id: 9,
    title: 'TypeScript高级类型系统',
    excerpt: '深入学习TypeScript的高级类型特性：泛型、条件类型、映射类型、模板字面量类型等。',
    content: 'TypeScript高级特性详解...',
    author: 'My3DWeb',
    date: '2024-01-30',
    category: 'frontend',
    tags: ['TypeScript', '泛型', '类型系统', '高级特性'],
    readTime: '16 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 10,
    title: 'Docker容器化部署指南',
    excerpt: '从Docker基础到生产环境部署，学习容器化技术的最佳实践和CI/CD流程。',
    content: 'Docker部署完整指南...',
    author: 'My3DWeb',
    date: '2024-01-25',
    category: 'tutorial',
    tags: ['Docker', '容器化', 'CI/CD', '部署'],
    readTime: '22 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 11,
    title: 'Vue Router 4 进阶使用技巧',
    excerpt: '掌握Vue Router 4的高级功能：路由守卫、动态路由、懒加载、路由元信息等实用技巧。',
    content: 'Vue Router高级使用方法...',
    author: 'My3DWeb',
    date: '2024-01-20',
    category: 'vue',
    tags: ['Vue Router', '路由守卫', '动态路由', 'Vue3'],
    readTime: '14 分钟',
    featured: false,
    image: '/api/placeholder/400/240'
  },
  {
    id: 12,
    title: '前端性能优化实战指南',
    excerpt: '全面的前端性能优化策略：代码分割、懒加载、缓存策略、图片优化、Core Web Vitals优化等。',
    content: '前端性能优化详细指南...',
    author: 'My3DWeb',
    date: '2024-01-15',
    category: 'frontend',
    tags: ['性能优化', '代码分割', '缓存', 'Web Vitals'],
    readTime: '28 分钟',
    featured: true,
    image: '/api/placeholder/400/240'
  }
])

const filteredPosts = computed(() => {
  let filtered = blogPosts.value

  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(post => post.category === selectedCategory.value)
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(post =>
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }

  return filtered
})

const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * postsPerPage
  const end = start + postsPerPage
  return filteredPosts.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredPosts.value.length / postsPerPage)
})

const featuredPosts = computed(() => {
  return blogPosts.value.filter(post => post.featured).slice(0, 3)
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const selectCategory = (categoryId) => {
  selectedCategory.value = categoryId
  currentPage.value = 1
}

const changePage = (page) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const animateCards = () => {
  nextTick(() => {
    const cards = document.querySelectorAll('.blog-card, .featured-card')
    cards.forEach((card, index) => {
      // 先移除动画类，确保重新触发
      card.classList.remove('animate-in')
      setTimeout(() => {
        card.classList.add('animate-in')
      }, index * 100)
    })
  })
}

onMounted(() => {
  animateCards()
})

// 监听过滤条件和分页变化，重新触发动画
watch([selectedCategory, searchQuery, currentPage], () => {
  animateCards()
})
</script>

<template>
  <div class="blog-container">
    <!-- Header Section -->
    <section class="blog-header">
      <div class="header-content">
        <h1 class="blog-title">技术博客</h1>
        <p class="blog-subtitle">分享前端开发、3D技术和编程思考</p>

        <!-- Search and Filter -->
        <div class="search-filter">
          <div class="search-box">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索文章..."
              class="search-input"
            >
            <div class="search-icon">🔍</div>
          </div>

          <div class="category-filter">
            <button
              v-for="category in categories"
              :key="category.id"
              @click="selectCategory(category.id)"
              :class="['category-btn', { active: selectedCategory === category.id }]"
            >
              {{ category.name }} ({{ category.count }})
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Posts -->
    <section class="featured-section" v-if="selectedCategory === 'all' && !searchQuery">
      <h2 class="section-title">精选文章</h2>
      <div class="featured-grid">
        <article
          v-for="post in featuredPosts"
          :key="post.id"
          class="featured-card"
        >
          <div class="featured-image">
            <div class="placeholder-image">📝</div>
            <div class="featured-badge">精选</div>
          </div>
          <div class="featured-content">
            <div class="post-meta">
              <span class="post-category">{{ categories.find(c => c.id === post.category)?.name }}</span>
              <span class="post-date">{{ formatDate(post.date) }}</span>
            </div>
            <h3 class="featured-title">{{ post.title }}</h3>
            <p class="featured-excerpt">{{ post.excerpt }}</p>
            <div class="post-footer">
              <div class="post-tags">
                <span v-for="tag in post.tags.slice(0, 3)" :key="tag" class="tag">
                  {{ tag }}
                </span>
              </div>
              <div class="read-time">{{ post.readTime }}</div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Blog Posts Grid -->
    <section class="posts-section">
      <div class="posts-header">
        <h2 class="section-title">
          {{ selectedCategory === 'all' ? '最新文章' : categories.find(c => c.id === selectedCategory)?.name }}
        </h2>
        <div class="posts-count">共 {{ filteredPosts.length }} 篇文章</div>
      </div>

      <div class="posts-grid">
        <article
          v-for="post in paginatedPosts"
          :key="post.id"
          class="blog-card"
        >
          <div class="card-image">
            <div class="placeholder-image">📄</div>
            <div class="card-overlay">
              <button class="read-btn">阅读文章</button>
            </div>
          </div>

          <div class="card-content">
            <div class="post-meta">
              <span class="post-category">{{ categories.find(c => c.id === post.category)?.name }}</span>
              <span class="post-date">{{ formatDate(post.date) }}</span>
            </div>

            <h3 class="card-title">{{ post.title }}</h3>
            <p class="card-excerpt">{{ post.excerpt }}</p>

            <div class="card-footer">
              <div class="post-tags">
                <span v-for="tag in post.tags.slice(0, 2)" :key="tag" class="tag">
                  {{ tag }}
                </span>
              </div>
              <div class="read-time">{{ post.readTime }}</div>
            </div>
          </div>
        </article>
      </div>

      <!-- Pagination -->
      <div class="pagination" v-if="totalPages > 1">
        <button
          @click="changePage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="page-btn"
        >
          上一页
        </button>

        <div class="page-numbers">
          <button
            v-for="page in totalPages"
            :key="page"
            @click="changePage(page)"
            :class="['page-number', { active: currentPage === page }]"
          >
            {{ page }}
          </button>
        </div>

        <button
          @click="changePage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="page-btn"
        >
          下一页
        </button>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter-section">
      <div class="newsletter-content">
        <h2>订阅技术动态</h2>
        <p>获取最新的前端技术文章和3D开发教程</p>
        <div class="newsletter-form">
          <input type="email" placeholder="输入您的邮箱地址" class="newsletter-input">
          <button class="newsletter-btn">订阅</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blog-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
}

.blog-header {
  padding: 6rem 2rem 4rem;
  text-align: center;
  background: rgba(0,0,0,0.3);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.blog-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.blog-subtitle {
  font-size: 1.3rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.search-filter {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
}

.search-box {
  position: relative;
  max-width: 500px;
  width: 100%;
}

.search-input {
  width: 100%;
  padding: 1rem 3rem 1rem 1rem;
  border-radius: 50px;
  border: none;
  font-size: 1rem;
  background: rgba(255,255,255,0.1);
  color: white;
  backdrop-filter: blur(10px);
}

.search-input::placeholder {
  color: rgba(255,255,255,0.7);
}

.search-icon {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
}

.category-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.category-btn {
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  border: 2px solid rgba(255,255,255,0.3);
  background: transparent;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.category-btn:hover,
.category-btn.active {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.5);
  transform: translateY(-2px);
}

.featured-section {
  padding: 4rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  margin-bottom: 3rem;
  text-align: center;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.featured-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  overflow: hidden;
  transition: transform 0.3s ease;
  border: 1px solid rgba(255,255,255,0.2);
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.featured-card.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.featured-card:hover {
  transform: translateY(-10px);
}

.featured-image {
  position: relative;
  height: 200px;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-image {
  font-size: 3rem;
  opacity: 0.7;
}

.featured-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  padding: 0.5rem 1rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.featured-content {
  padding: 2rem;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  opacity: 0.8;
}

.post-category {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
}

.featured-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  line-height: 1.4;
}

.featured-excerpt {
  margin-bottom: 1.5rem;
  line-height: 1.6;
  opacity: 0.9;
}

.posts-section {
  padding: 4rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.posts-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.posts-count {
  font-size: 1rem;
  opacity: 0.8;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.blog-card {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255,255,255,0.2);
  opacity: 0;
  transform: translateY(30px);
}

.blog-card.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.blog-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.card-image {
  position: relative;
  height: 180px;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card-image:hover .card-overlay {
  opacity: 1;
}

.read-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  border: none;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transform: translateY(10px);
  transition: transform 0.3s ease;
}

.card-overlay:hover .read-btn {
  transform: translateY(0);
}

.card-content {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  line-height: 1.4;
}

.card-excerpt {
  margin-bottom: 1.5rem;
  line-height: 1.6;
  opacity: 0.9;
  font-size: 0.95rem;
}

.card-footer,
.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: rgba(255,255,255,0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

.read-time {
  font-size: 0.9rem;
  opacity: 0.7;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 3rem;
}

.page-btn,
.page-number {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  background: rgba(255,255,255,0.1);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-number.active {
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
}

.newsletter-section {
  background: rgba(0,0,0,0.4);
  padding: 4rem 2rem;
  text-align: center;
}

.newsletter-content {
  max-width: 600px;
  margin: 0 auto;
}

.newsletter-content h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.newsletter-content p {
  margin-bottom: 2rem;
  opacity: 0.9;
}

.newsletter-form {
  display: flex;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
}

.newsletter-input {
  flex: 1;
  padding: 1rem;
  border-radius: 8px;
  border: none;
  background: rgba(255,255,255,0.1);
  color: white;
}

.newsletter-input::placeholder {
  color: rgba(255,255,255,0.7);
}

.newsletter-btn {
  padding: 1rem 2rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.newsletter-btn:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .blog-title {
    font-size: 2.5rem;
  }

  .featured-grid {
    grid-template-columns: 1fr;
  }

  .posts-grid {
    grid-template-columns: 1fr;
  }

  .posts-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .category-filter {
    gap: 0.5rem;
  }

  .category-btn {
    font-size: 0.8rem;
    padding: 0.4rem 1rem;
  }
}
</style>