<template>
  <aside class="fixed left-0 top-0 h-screen w-[78px] bg-sidebar flex flex-col items-center pt-3 z-50">
    <!-- Hamburger -->
    <button class="w-full flex items-center justify-center py-2 mb-2 text-sidebar-foreground/50 hover:text-sidebar-foreground/80 transition-colors">
      <Menu :size="17" />
    </button>

    <!-- Logo -->
    <RouterLink to="/" class="flex items-center gap-1 mb-5">
      <div class="w-5 h-5 rounded-sm bg-primary flex items-center justify-center flex-shrink-0">
        <Play :size="9" class="text-primary-foreground fill-current ml-0.5" />
      </div>
      <span class="text-primary font-black text-[17px] tracking-tight leading-none">优酷</span>
    </RouterLink>

    <!-- Navigation -->
    <nav class="flex-1 w-full flex flex-col overflow-y-auto scrollbar-hide">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="relative flex flex-col items-center gap-0.5 py-[7px] px-1 transition-colors"
        :class="$route.path === item.path
          ? 'text-primary'
          : 'text-sidebar-foreground/60 hover:text-sidebar-foreground/90'"
      >
        <!-- Active left bar -->
        <div
          v-if="$route.path === item.path"
          class="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-primary rounded-r"
        />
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
  Baby, BookOpen, Dumbbell, BookMarked, Cast, Gamepad2, GraduationCap,
  Mic2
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
