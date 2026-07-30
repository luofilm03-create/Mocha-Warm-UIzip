<template>
  <section class="py-8 px-6">
    <!-- Section Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-semibold text-foreground">{{ title }}</h2>
      <a 
        v-if="moreLink"
        :href="moreLink" 
        class="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors group"
      >
        More
        <ChevronRight :size="16" class="transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>

    <!-- Movies Container -->
    <div class="relative">
      <div 
        ref="scrollContainer"
        class="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
        style="-webkit-overflow-scrolling: touch;"
      >
        <MovieCard 
          v-for="movie in movies" 
          :key="movie.id" 
          :movie="movie" 
        />
      </div>

      <!-- Scroll Arrow -->
      <button 
        v-if="canScroll"
        @click="scrollRight"
        class="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 z-10"
      >
        <ChevronRight :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ChevronRight } from 'lucide-vue-next';
import MovieCard from './MovieCard.vue';
import type { Movie } from '../data/movies';

defineProps<{
  title: string;
  movies: Movie[];
  moreLink?: string;
}>();

const scrollContainer = ref<HTMLElement | null>(null);
const canScroll = ref(false);

onMounted(() => {
  if (scrollContainer.value) {
    canScroll.value = scrollContainer.value.scrollWidth > scrollContainer.value.clientWidth;
  }
});

const scrollRight = () => {
  if (scrollContainer.value) {
    scrollContainer.value.scrollBy({ left: 400, behavior: 'smooth' });
  }
};
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
