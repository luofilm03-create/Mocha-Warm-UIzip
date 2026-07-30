<template>
  <section class="py-4 px-4">
    <!-- Header -->
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <div class="w-[3px] h-[14px] rounded-full bg-primary" />
        <h2 class="text-[14px] font-semibold text-foreground">{{ title }}</h2>
      </div>
      <a
        v-if="moreLink"
        :href="moreLink"
        class="flex items-center gap-0.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
      >
        {{ moreText || '更多' }}<ChevronRight :size="12" />
      </a>
    </div>

    <!-- 9-per-row grid -->
    <div class="grid gap-2" style="grid-template-columns: repeat(9, 1fr);">
      <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next';
import MovieCard from './MovieCard.vue';
import type { Movie } from '../data/movies';

defineProps<{
  title: string;
  movies: Movie[];
  moreLink?: string;
  moreText?: string;
}>();
</script>
