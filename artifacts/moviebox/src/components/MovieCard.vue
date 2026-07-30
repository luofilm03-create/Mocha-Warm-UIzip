<template>
  <div class="group relative flex-shrink-0 w-[160px] cursor-pointer">
    <!-- Poster -->
    <div class="relative aspect-[2/3] rounded-xl overflow-hidden bg-card shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
      <img 
        :src="movie.posterUrl" 
        :alt="movie.title"
        class="w-full h-full object-cover"
      />
      
      <!-- Language Badge -->
      <div class="absolute top-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-sm rounded text-[10px] text-white font-medium">
        {{ movie.language }}
      </div>

      <!-- Bookmark Icon -->
      <button 
        class="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all"
        :class="movie.isBookmarked ? 'bg-primary text-primary-foreground' : 'bg-black/50 hover:bg-black/70 text-white'"
      >
        <Bookmark :size="14" :class="{ 'fill-current': movie.isBookmarked }" />
      </button>

      <!-- Hover Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
        <button class="flex items-center gap-1 px-3 py-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-xs font-semibold transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <Play :size="12" class="fill-current" />
          Play
        </button>
      </div>
    </div>

    <!-- Title -->
    <h3 class="mt-3 text-sm font-medium text-foreground line-clamp-2 leading-tight">
      {{ movie.title }}
    </h3>
    <p class="text-xs text-muted-foreground mt-0.5">
      {{ movie.year }} • {{ movie.genre }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { Bookmark, Play } from 'lucide-vue-next';
import type { Movie } from '../data/movies';

defineProps<{
  movie: Movie;
}>();
</script>
