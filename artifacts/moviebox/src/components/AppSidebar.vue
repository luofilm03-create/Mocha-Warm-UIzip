<template>
  <aside
    class="fixed left-0 top-0 h-screen w-[82px] flex flex-col items-center pt-3 z-50"
    style="background: hsl(var(--sidebar)); border-right: 1px solid hsl(var(--sidebar-border));"
  >
    <!-- Hamburger -->
    <button class="w-full flex items-center justify-center py-2 mb-2 text-muted-foreground hover:text-foreground transition-colors">
      <Menu :size="16" />
    </button>

    <!-- Logo -->
    <RouterLink to="/" class="flex items-center gap-1 mb-5 group">
      <div
        class="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 shadow-warm"
        style="background: linear-gradient(135deg, hsl(var(--primary)), hsl(22,72%,48%));"
      >
        <Play :size="9" class="text-white fill-white ml-0.5" />
      </div>
      <span class="font-black text-[16px] tracking-tight" style="color: hsl(var(--primary));">优酷</span>
    </RouterLink>

    <!-- Navigation -->
    <nav class="flex-1 w-full flex flex-col overflow-y-auto scrollbar-hide px-2 gap-0.5">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="relative flex flex-col items-center gap-0.5 py-2 rounded-xl transition-all duration-200 group"
        :class="$route.path === item.path
          ? 'text-primary-foreground'
          : 'text-muted-foreground hover:text-foreground hover:bg-white/60'"
        :style="$route.path === item.path
          ? 'background: linear-gradient(135deg, hsl(var(--primary)), hsl(22,72%,48%)); box-shadow: 0 4px 12px rgba(217,118,64,0.25);'
          : ''"
      >
        <component :is="item.icon" :size="14" />
        <span class="text-[10px] leading-tight text-center">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router';
import {
  Play, Menu, Home, Tv, Film, Sparkles, Clapperboard, Crown,
  Baby, BookOpen, Dumbbell, BookMarked, Cast, Gamepad2, GraduationCap, Mic2
} from 'lucide-vue-next';

const $route = useRoute();

const navItems = [
  { path: '/',             label: '首页',   icon: Home },
  { path: '/featured',    label: '九门',   icon: Clapperboard },
  { path: '/tv-show',     label: '电视剧', icon: Tv },
  { path: '/animation',   label: '动漫',   icon: Sparkles },
  { path: '/movie',       label: '电影',   icon: Film },
  { path: '/variety',     label: '综艺',   icon: Mic2 },
  { path: '/short',       label: '短剧',   icon: Clapperboard },
  { path: '/vip',         label: '会员中心', icon: Crown },
  { path: '/kids',        label: '少儿',   icon: Baby },
  { path: '/documentary', label: '纪录片', icon: BookOpen },
  { path: '/sports',      label: '体育',   icon: Dumbbell },
  { path: '/culture',     label: '人文',   icon: BookMarked },
  { path: '/live',        label: '直播',   icon: Cast },
  { path: '/games',       label: '游戏',   icon: Gamepad2 },
  { path: '/learn',       label: '乐学',   icon: GraduationCap },
];
</script>
