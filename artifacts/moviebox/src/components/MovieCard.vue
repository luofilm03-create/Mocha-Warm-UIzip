<template>
  <div class="group relative flex-shrink-0 cursor-pointer" style="width: 148px;">
    <!-- Poster -->
    <div class="relative overflow-hidden rounded-md bg-card" style="aspect-ratio: 2/3;">
      <img
        :src="movie.posterUrl"
        :alt="movie.title"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Dark gradient at bottom for episode text -->
      <div class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/80 to-transparent" />

      <!-- Bottom episode text -->
      <div v-if="movie.bottomText" class="absolute bottom-1.5 left-0 right-0 text-center">
        <span class="text-white/70 text-[9px]">{{ movie.bottomText }}</span>
      </div>

      <!-- Top-left badge -->
      <div
        v-if="movie.topLeftBadge"
        class="absolute top-0 left-0 rounded-br-md px-1.5 py-0.5 text-[9px] font-bold leading-tight whitespace-pre-line"
        :class="badgeClass(movie.topLeftBadge.type)"
      >{{ movie.topLeftBadge.label }}<template v-if="movie.topLeftBadge.score"> {{ movie.topLeftBadge.score }}</template></div>

      <!-- Top-right badge -->
      <div
        v-if="movie.topRightBadge"
        class="absolute top-0 right-0 rounded-bl-md px-1.5 py-0.5 text-[9px] font-bold leading-tight whitespace-pre-line text-right"
        :class="badgeClass(movie.topRightBadge.type)"
      >{{ movie.topRightBadge.label }}</div>

      <!-- Hover play overlay -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/30">
        <div class="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
          <Play :size="16" class="fill-white text-white ml-0.5" />
        </div>
      </div>
    </div>

    <!-- Title below card -->
    <p class="mt-1.5 text-[12px] text-foreground/80 line-clamp-1 leading-tight group-hover:text-foreground transition-colors">
      {{ movie.title }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { Play } from 'lucide-vue-next';
import type { Movie, BadgeType } from '../data/movies';

defineProps<{ movie: Movie }>();

function badgeClass(type: BadgeType): string {
  switch (type) {
    case '新上线':
      return 'bg-primary text-primary-foreground';
    case '独播':
      return 'bg-blue-600 text-white';
    case '广告':
      return 'bg-gray-600/90 text-white';
    case '豆瓣':
      return 'bg-green-700 text-white';
    case 'SVIP':
      return 'bg-red-600 text-white';
    case '热度榜':
      return 'bg-orange-500/90 text-white';
    case '限免中':
      return 'bg-red-500 text-white';
    case '点播结合':
      return 'bg-yellow-600 text-white';
    case '学习时刻':
      return 'bg-red-700 text-white';
    default:
      return 'bg-gray-700 text-white';
  }
}
</script>
