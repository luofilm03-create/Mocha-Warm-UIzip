<template>
  <aside class="fixed left-0 top-0 h-screen w-[100px] bg-sidebar border-r border-sidebar-border flex flex-col items-center py-4 z-50">
    <!-- Hamburger Menu -->
    <button class="w-8 h-8 flex items-center justify-center mb-4 text-sidebar-foreground">
      <Menu :size="20" />
    </button>

    <!-- Logo -->
    <RouterLink to="/" class="flex items-center gap-2 mb-6 px-2 group">
      <div class="w-8 h-8 rounded bg-sidebar-primary flex items-center justify-center transition-transform group-hover:scale-105 flex-shrink-0">
        <Play :size="16" class="text-sidebar-primary-foreground fill-current" />
      </div>
      <span class="text-sidebar-foreground text-sm font-semibold whitespace-nowrap">MovieBox</span>
    </RouterLink>

    <!-- Language Selector -->
    <div class="mb-4 px-3 w-full">
      <button class="w-full text-[9px] text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors flex items-center justify-between px-2 py-1">
        <span>ENGLISH</span>
        <ChevronDown :size="10" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 w-full px-2 space-y-0.5 overflow-y-auto">
      <RouterLink 
        v-for="item in navItems" 
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-2 px-2 py-2.5 rounded-md transition-all hover:bg-sidebar-accent group relative text-sidebar-foreground"
        :class="{ 'bg-sidebar-primary text-sidebar-primary-foreground': $route.path === item.path }"
      >
        <component :is="item.icon" :size="16" class="flex-shrink-0" />
        <span class="text-[11px] leading-tight">{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- Get MovieBox Banner -->
    <div class="w-full px-2 mt-3">
      <div class="bg-gradient-to-br from-accent/30 to-accent/10 rounded-lg p-2.5 border border-accent/40">
        <div class="text-[9px] text-sidebar-foreground/90 text-center leading-tight mb-1.5">
          Get MovieBox
        </div>
        <button class="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-[9px] font-medium py-1 rounded transition-colors">
          Download
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router';
import { Play, ChevronDown, Home, Tv, Film, Sparkles, TrendingUp, Smartphone, Monitor, Download, Gamepad2, Crown, Menu } from 'lucide-vue-next';

const $route = useRoute();

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/tv-show', label: 'TV Show', icon: Tv },
  { path: '/movie', label: 'Movie', icon: Film },
  { path: '/animation', label: 'Animation', icon: Sparkles },
  { path: '/most-watched', label: 'Most Watched', icon: TrendingUp },
  { path: '/app', label: 'MovieBox App', icon: Smartphone },
  { path: '/tv-apk', label: 'Moviebox TV APK', icon: Monitor },
  { path: '/download', label: 'FM Download', icon: Download },
  { path: '/games', label: 'Games', icon: Gamepad2 },
  { path: '/premium', label: 'Premium Center', icon: Crown }
];
</script>
