<template>
  <aside
    class="fixed left-0 top-0 h-screen flex flex-col items-center pt-2 z-50"
    style="width:62px; background:hsl(var(--sidebar)); border-right:1px solid hsl(var(--sidebar-border));"
  >
    <!-- Hamburger -->
    <button class="w-full flex items-center justify-center py-2 mb-1 text-sidebar-foreground/40 hover:text-sidebar-foreground/80 transition-colors">
      <Menu :size="15" />
    </button>

    <!-- Logo -->
    <RouterLink to="/" class="flex items-center gap-0.5 mb-4">
      <div class="w-5 h-5 rounded-md flex items-center justify-center" style="background:hsl(var(--primary));">
        <Play :size="8" class="fill-current ml-[1px]" style="color:hsl(var(--primary-foreground));" />
      </div>
      <span class="font-black text-[14px] tracking-tight" style="color:hsl(var(--primary));">优酷</span>
    </RouterLink>

    <!-- Nav -->
    <nav class="flex-1 w-full flex flex-col overflow-y-auto scrollbar-hide gap-px px-1.5">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="relative flex flex-col items-center gap-0.5 py-1.5 rounded-lg transition-all duration-200"
        :class="$route.path === item.path
          ? 'text-primary'
          : 'text-sidebar-foreground/50 hover:text-sidebar-foreground/90 hover:bg-white/5'"
      >
        <div v-if="$route.path === item.path"
          class="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-5 rounded-r"
          style="background:hsl(var(--primary));"
        />
        <component :is="item.icon" :size="13" />
        <span class="text-[9px] leading-tight text-center">{{ item.label }}</span>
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
