<template>
  <!-- No border — shadow below creates section depth without a line -->
  <header
    class="flex items-center justify-end gap-3 px-4 py-2 sticky top-0 z-40"
    style="background:rgba(10,10,10,0.92); backdrop-filter:blur(16px); box-shadow:0 4px 24px rgba(0,0,0,0.45);"
  >
    <div class="relative flex-1 max-w-xs">
      <input
        type="search"
        :placeholder="searchPlaceholder"
        class="w-full h-8 pl-4 pr-9 rounded-full text-xs text-foreground placeholder:text-muted-foreground/50
               focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
        style="background:hsl(var(--card));"
      />
      <button class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
        <Search :size="13" />
      </button>
    </div>

    <button
      class="flex items-center gap-1 px-3 h-7 rounded text-[11px] font-semibold whitespace-nowrap transition-all hover:opacity-90"
      style="background:linear-gradient(135deg,hsl(40,92%,56%),hsl(36,88%,48%));
             color:hsl(var(--accent-foreground));
             box-shadow:0 2px 10px rgba(240,160,40,0.25);"
    >
      <Crown :size="11" />会员特惠
    </button>

    <div class="flex items-center gap-0.5">
      <button
        v-for="btn in iconBtns" :key="btn.label"
        class="flex flex-col items-center gap-0.5 w-9 py-1 rounded-lg
               text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
      >
        <component :is="btn.icon" :size="13" />
        <span class="text-[9px]">{{ btn.label }}</span>
      </button>
    </div>

    <button class="flex items-center gap-1.5 px-3 h-7 rounded-full text-xs font-medium
                   text-muted-foreground hover:text-foreground hover:bg-white/6 transition-all">
      <UserCircle :size="14" />登录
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
