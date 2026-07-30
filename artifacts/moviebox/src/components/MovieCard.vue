<template>
  <div class="group relative flex-shrink-0 cursor-pointer" style="width: 148px;">
    <!-- Poster shell -->
    <div
      class="relative overflow-hidden transition-all duration-300 group-hover:-translate-y-1"
      style="aspect-ratio: 2/3; border-radius: 14px; box-shadow: var(--shadow-card);"
      :style="{ '--shadow-card': '0 2px 14px rgba(120,70,30,0.09), 0 1px 4px rgba(120,70,30,0.06)' }"
    >
      <!-- Poster image -->
      <img
        :src="movie.posterUrl"
        :alt="movie.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        loading="lazy"
      />

      <!-- Warm overlay — always subtle, more visible on hover -->
      <div
        class="absolute inset-0 transition-opacity duration-300"
        style="background: linear-gradient(180deg, transparent 50%, rgba(60,30,10,0.55) 100%); opacity:0.7; border-radius:14px;"
      />

      <!-- Bottom episode label -->
      <div v-if="movie.bottomText" class="absolute bottom-2 left-0 right-0 text-center px-1">
        <span class="text-[9px] font-medium" style="color: rgba(255,255,255,0.75);">{{ movie.bottomText }}</span>
      </div>

      <!-- Top-left badge -->
      <div
        v-if="movie.topLeftBadge"
        class="absolute top-0 left-0 px-1.5 py-[3px] text-[9px] font-bold leading-tight whitespace-pre-line"
        :class="badgeClass(movie.topLeftBadge.type)"
        style="border-radius: 0 0 8px 0;"
      >{{ movie.topLeftBadge.label }}<template v-if="movie.topLeftBadge.score"> {{ movie.topLeftBadge.score }}</template></div>

      <!-- Top-right badge -->
      <div
        v-if="movie.topRightBadge"
        class="absolute top-0 right-0 px-1.5 py-[3px] text-[9px] font-bold leading-tight whitespace-pre-line text-right"
        :class="badgeClass(movie.topRightBadge.type)"
        style="border-radius: 0 0 0 8px;"
      >{{ movie.topRightBadge.label }}</div>

      <!-- Hover play pill -->
      <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div
          class="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white"
          style="background: rgba(217,118,64,0.88); border-radius: 999px; backdrop-filter: blur(6px); box-shadow: 0 4px 14px rgba(217,118,64,0.4);"
        >
          <Play :size="11" class="fill-white" />
          播放
        </div>
      </div>
    </div>

    <!-- Title -->
    <p
      class="mt-2 text-[12px] font-medium line-clamp-1 leading-tight transition-colors duration-200"
      style="color: hsl(25,30%,28%);"
      :style="{ color: 'hsl(25,30%,28%)' }"
    >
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
    case '新上线':  return 'bg-primary text-white';
    case '独播':    return 'bg-blue-500/90 text-white';
    case '广告':    return 'bg-gray-500/80 text-white';
    case '豆瓣':    return 'bg-emerald-600/90 text-white';
    case 'SVIP':    return 'bg-red-500/90 text-white';
    case '热度榜':  return 'bg-orange-500/90 text-white';
    case '限免中':  return 'bg-rose-500/90 text-white';
    case '点播结合':return 'bg-amber-500/90 text-white';
    case '学习时刻':return 'bg-red-700/90 text-white';
    default:        return 'bg-gray-600/80 text-white';
  }
}
</script>
