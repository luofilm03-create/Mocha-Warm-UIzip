<template>
  <section class="py-5 px-5">
    <!-- Row header -->
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-[15px] font-semibold text-foreground">{{ title }}</h2>
      <a
        v-if="moreLink"
        :href="moreLink"
        class="flex items-center gap-0.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors"
      >
        {{ moreText || '更多' }}
        <ChevronRight :size="13" />
      </a>
    </div>

    <!-- Scrollable row -->
    <div class="relative">
      <div
        ref="scrollContainer"
        class="flex gap-2.5 overflow-x-auto scrollbar-hide"
        style="-webkit-overflow-scrolling: touch;"
      >
        <MovieCard
          v-for="movie in movies"
          :key="movie.id"
          :movie="movie"
        />
      </div>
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
