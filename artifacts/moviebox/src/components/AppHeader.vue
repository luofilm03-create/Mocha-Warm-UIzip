<template>
  <header class="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
    <div class="flex items-center gap-4 px-6 py-4">
      <!-- Search Bar -->
      <div class="flex-1 max-w-2xl relative">
        <Search :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search movies/ TV Shows"
          class="w-full pl-10 pr-4 py-2.5 bg-card border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
        />
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-3">
        <!-- Go Premium -->
        <button class="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5">
          Go Premium
        </button>

        <!-- Download App -->
        <button class="px-5 py-2.5 bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground text-sm font-semibold rounded-lg transition-all">
          Download App
        </button>

        <!-- Log In -->
        <button class="flex items-center gap-2 px-4 py-2.5 hover:bg-muted rounded-lg transition-colors">
          <UserCircle2 :size="20" class="text-foreground" />
          <span class="text-sm font-medium text-foreground">Log In</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Search, UserCircle2 } from 'lucide-vue-next';
</script>
