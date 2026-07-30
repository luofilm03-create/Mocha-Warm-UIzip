<template>
  <section class="py-4 px-5">
    <!-- Section header -->
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <!-- Warm accent bar -->
        <div class="w-[3px] h-4 rounded-full" style="background: hsl(var(--primary));" />
        <h2 class="text-[15px] font-bold" style="color: hsl(var(--foreground));">{{ title }}</h2>
      </div>
      <a
        v-if="moreLink"
        :href="moreLink"
        class="flex items-center gap-0.5 text-[12px] transition-colors hover:opacity-80"
        style="color: hsl(var(--muted-foreground));"
      >
        {{ moreText || '更多' }}
        <ChevronRight :size="13" />
      </a>
    </div>

    <!-- Cards row -->
    <div
      ref="scrollContainer"
      class="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
      style="-webkit-overflow-scrolling: touch;"
    >
      <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ChevronRight } from 'lucide-vue-next';
import MovieCard from './MovieCard.vue';
import type { Movie } from '../data/movies';

defineProps<{
  title: string;
  movies: Movie[];
  moreLink?: string;
  moreText?: string;
}>();

const scrollContainer = ref<HTMLElement | null>(null);
</script>
