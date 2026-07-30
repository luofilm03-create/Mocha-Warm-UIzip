<template>
  <header class="flex items-center justify-end gap-3 px-5 py-2.5 sticky top-0 z-40 bg-background/80 backdrop-blur-sm">
    <!-- Search Bar -->
    <div class="relative flex-1 max-w-xs">
      <input
        type="search"
        :placeholder="searchPlaceholder"
        class="w-full h-8 pl-4 pr-9 bg-card/80 border border-border/60 rounded-full text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/60 transition-colors"
      />
      <button class="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
        <Search :size="14" />
      </button>
    </div>

    <!-- VIP button -->
    <button class="flex items-center gap-1 px-3 h-7 bg-accent/20 border border-accent/40 hover:bg-accent/30 rounded text-accent text-[11px] font-semibold transition-colors whitespace-nowrap">
      <Crown :size="11" class="fill-accent/80" />
      会员特惠
    </button>

    <!-- Icon buttons -->
    <div class="flex items-center gap-1">
      <button class="flex flex-col items-center gap-0.5 w-9 py-1 text-muted-foreground hover:text-foreground transition-colors" title="筛选">
        <SlidersHorizontal :size="14" />
        <span class="text-[9px]">筛选</span>
      </button>
      <button class="flex flex-col items-center gap-0.5 w-9 py-1 text-muted-foreground hover:text-foreground transition-colors" title="历史">
        <History :size="14" />
        <span class="text-[9px]">历史</span>
      </button>
      <button class="flex flex-col items-center gap-0.5 w-9 py-1 text-muted-foreground hover:text-foreground transition-colors" title="投屏">
        <Monitor :size="14" />
        <span class="text-[9px]">投屏</span>
      </button>
    </div>

    <!-- Login -->
    <button class="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
      <UserCircle :size="18" />
      <span class="text-xs">登录</span>
    </button>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Search, Crown, SlidersHorizontal, History, Monitor, UserCircle } from 'lucide-vue-next';

const searchPlaceholder = ref('长月烬明');
</script>
