<template>
  <!-- fills its grid cell -->
  <div class="group relative cursor-pointer w-full">
    <!-- Poster -->
    <div
      class="relative w-full overflow-hidden rounded-lg bg-card"
      style="aspect-ratio: 2/3;"
    >
      <img
        :src="movie.posterUrl"
        :alt="movie.title"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
        loading="lazy"
      />

      <!-- Bottom gradient + episode text -->
      <div class="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent" />
      <div v-if="movie.bottomText" class="absolute bottom-1.5 left-0 right-0 text-center px-1">
        <span class="text-[9px]" style="color:rgba(255,255,255,0.65);">{{ movie.bottomText }}</span>
      </div>

      <!-- Top-left badge -->
      <div
        v-if="movie.topLeftBadge"
        class="absolute top-0 left-0 px-1.5 py-[3px] text-[8px] font-bold leading-tight whitespace-pre-line rounded-br-md"
        :class="badgeClass(movie.topLeftBadge.type)"
      >{{ movie.topLeftBadge.label }}<template v-if="movie.topLeftBadge.score"> {{ movie.topLeftBadge.score }}</template></div>

      <!-- Top-right badge -->
      <div
        v-if="movie.topRightBadge"
        class="absolute top-0 right-0 px-1.5 py-[3px] text-[8px] font-bold leading-tight whitespace-pre-line text-right rounded-bl-md"
        :class="badgeClass(movie.topRightBadge.type)"
      >{{ movie.topRightBadge.label }}</div>

      <!-- Hover overlay -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/25">
        <div
          class="flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold text-white"
          style="background:hsl(var(--primary)/0.9); box-shadow:0 2px 12px rgba(0,200,167,0.35);"
        >
          <Play :size="10" class="fill-white" />播放
        </div>
      </div>
    </div>

    <!-- Title -->
    <p class="mt-1.5 text-[11px] leading-tight line-clamp-1 text-foreground/75 group-hover:text-foreground transition-colors">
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
    case '新上线':  return 'bg-primary text-primary-foreground';
    case '独播':    return 'bg-blue-600/90 text-white';
    case '广告':    return 'bg-gray-600/80 text-white';
    case '豆瓣':    return 'bg-emerald-700/90 text-white';
    case 'SVIP':    return 'bg-red-600/90 text-white';
    case '热度榜':  return 'bg-orange-500/90 text-white';
    case '限免中':  return 'bg-rose-600/90 text-white';
    case '点播结合':return 'bg-amber-600/90 text-white';
    case '学习时刻':return 'bg-red-800/90 text-white';
    default:        return 'bg-gray-700/80 text-white';
  }
}
</script>
