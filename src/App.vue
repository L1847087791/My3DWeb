<script setup>
import gsap from 'gsap'

const beforeEnter = (el) => {
  // 设置绝对定位，让新旧页面可以重叠
  el.style.position = 'absolute'
  el.style.top = '0'
  el.style.left = '0'
  el.style.width = '100%'

  gsap.set(el, {
    opacity: 0,
    x: -30  // 从左方进入
  })
}

const enter = (el, done) => {
  gsap.to(el, {
    opacity: 1,
    x: 0,  // 移动到原位
    duration: 0.6,
    ease: 'power2.out',
    onComplete: () => {
      // 动画完成后移除绝对定位，恢复正常文档流
      el.style.position = ''
      el.style.top = ''
      el.style.left = ''
      el.style.width = ''
      done()
    }
  })
}

const leave = (el, done) => {
  // 离开时也设置绝对定位
  el.style.position = 'absolute'
  el.style.top = '0'
  el.style.left = '0'
  el.style.width = '100%'

  gsap.to(el, {
    opacity: 0,
    x: 30,  // 右侧离开
    duration: 0.4,
    ease: 'power2.in',
    onComplete: done
  })
}
</script>

<template>
  <div class="main">
    <router-view v-slot="{ Component }">
      <transition name="page" @before-enter="beforeEnter" @enter="enter" @leave="leave">
        <component :is="Component" :key="$route.path" />
      </transition>
    </router-view>
  </div>
</template>

<style scoped>
.main {
  position: relative;
  /* 为绝对定位的子元素提供定位上下文 */
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* 确保容器有足够高度 */
  width: 100%;
  /* 确保宽度100% */
  overflow-x: hidden;
  /* 防止水平滚动 */
}
</style>
