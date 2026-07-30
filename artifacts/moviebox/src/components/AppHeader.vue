<template>
  <header
    class="flex items-center justify-end gap-3 px-5 py-2.5 sticky top-0 z-40"
    style="background: rgba(247,243,236,0.85); backdrop-filter: blur(16px); border-bottom: 1px solid hsl(34,28%,91%);"
  >
    <!-- Search Bar -->
    <div class="relative flex-1 max-w-xs">
      <input
        type="search"
        :placeholder="searchPlaceholder"
        class="w-full h-8 pl-4 pr-9 rounded-full text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        style="background: hsl(var(--card)); border: 1.5px solid hsl(var(--border)); box-shadow: 0 1px 4px rgba(120,70,30,0.06);"
      />
      <button class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-primary transition-colors">
        <Search :size="13" />
      </button>
    </div>

    <!-- VIP button -->
    <button
      class="flex items-center gap-1.5 px-3 h-7 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap hover:scale-[1.03]"
      style="background: linear-gradient(135deg, hsl(36,88%,60%), hsl(36,88%,52%)); color: hsl(25,35%,12%); box-shadow: 0 2px 10px rgba(240,160,48,0.28);"
    >
      <Crown :size="11" />
      会员特惠
    </button>

    <!-- Icon buttons -->
    <div class="flex items-center gap-1">
      <button
        v-for="btn in iconBtns"
        :key="btn.label"
        class="flex flex-col items-center gap-0.5 w-9 py-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/70 transition-all"
        :title="btn.label"
      >
        <component :is="btn.icon" :size="13" />
        <span class="text-[9px]">{{ btn.label }}</span>
      </button>
    </div>

    <!-- Login -->
    <button
      class="flex items-center gap-1.5 px-3 h-7 rounded-full text-xs font-medium transition-all hover:scale-[1.03]"
      style="background: hsl(var(--card)); border: 1.5px solid hsl(var(--border)); color: hsl(var(--foreground)); box-shadow: 0 1px 4px rgba(120,70,30,0.06);"
    >
      <UserCircle :size="14" />
      登录
    </button>
  </header>
</template>

<script setup lang="ts">
import { Search, Crown, SlidersHorizontal, History, Monitor, UserCircle } from 'lucide-vue-next';

const searchPlaceholder = '长月烬明';
const iconBtns = [
  { label: '筛选', icon: SlidersHorizontal },
  { label: '历史', icon: History },
  { label: '投屏', icon: Monitor },
];
</script>
