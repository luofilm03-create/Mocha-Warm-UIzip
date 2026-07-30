<template>
  <div class="relative w-full overflow-hidden" style="height: 62vh; min-height: 400px; max-height: 540px;">
    <!-- Slides -->
    <div
      v-for="(slide, index) in slides"
      :key="slide.id"
      class="absolute inset-0 transition-opacity duration-700 ease-out"
      :style="{ opacity: currentSlide === index ? 1 : 0, zIndex: currentSlide === index ? 1 : 0 }"
    >
      <!-- Multi-layer cinematic background -->
      <div class="absolute inset-0" :style="{ background: slide.backdropGradient }" />

      <!-- Radial glow — bottom center, like lighting from below a character -->
      <div
        class="absolute inset-0"
        :style="{
          background: `radial-gradient(ellipse 80% 60% at 60% 85%, ${slide.glowColor || 'rgba(40,60,120,0.5)'} 0%, transparent 70%)`
        }"
      />

      <!-- Directional atmospheric haze (left-to-right fade) -->
      <div class="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-black/10" />
      <!-- Bottom vignette into page bg -->
      <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <!-- Top subtle darken -->
      <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />

      <!-- Subtle misty horizontal streaks for atmosphere -->
      <div class="absolute inset-0 opacity-10"
        style="background: repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0px, transparent 2px, transparent 40px);" />

      <!-- Content -->
      <div class="relative h-full flex flex-col justify-end pb-10 px-8 z-10">
        <!-- Large title -->
        <h1
          class="text-white font-black leading-none mb-4"
          style="font-size: clamp(3.5rem, 9vw, 6rem); letter-spacing: 0.08em; text-shadow: 0 4px 24px rgba(0,0,0,0.9), 0 0 60px rgba(0,0,0,0.6), 2px 2px 0 rgba(0,0,0,0.4);"
        >
          {{ slide.title }}
        </h1>

        <!-- Tags row -->
        <div class="flex items-center gap-2 mb-3 flex-wrap">
          <span class="px-2 py-0.5 bg-primary text-primary-foreground text-[11px] font-bold rounded-sm leading-snug">独播</span>
          <span
            v-for="tag in slide.tags.filter((t: string) => t !== '独播')"
            :key="tag"
            class="text-white/65 text-xs"
          >{{ tag }}</span>
        </div>

        <!-- Cast & description -->
        <p class="text-white/70 text-[13px] leading-relaxed max-w-lg mb-1 line-clamp-2">
          {{ slide.cast }}
        </p>

        <!-- NEW label + play button -->
        <div class="flex items-center gap-4 mt-4">
          <div v-if="slide.isNew" class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 bg-accent text-accent-foreground text-[9px] font-black rounded-sm leading-none tracking-wide">NEW</span>
            <span class="text-accent text-[12px] font-semibold">{{ slide.newLabel }}</span>
          </div>

          <button
            class="flex items-center gap-2 px-6 py-2 rounded text-sm font-medium text-white transition-all"
            style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2);"
            onmouseover="this.style.background='rgba(255,255,255,0.22)'"
            onmouseout="this.style.background='rgba(255,255,255,0.12)'"
          >
            <Play :size="14" class="fill-white" />
            播放
          </button>
        </div>
      </div>
    </div>

    <!-- Volume icon -->
    <button class="absolute bottom-8 right-6 z-20 w-8 h-8 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors">
      <Volume2 :size="18" />
    </button>

    <!-- Slide dot indicators -->
    <div class="absolute bottom-4 left-8 flex items-center gap-1.5 z-20">
      <button
        v-for="(_, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        class="rounded-full transition-all duration-300"
        :class="currentSlide === index ? 'w-5 h-1.5 bg-primary' : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/50'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Play, Volume2 } from 'lucide-vue-next';
import type { HeroSlide } from '../data/movies';

const props = defineProps<{ slides: HeroSlide[] }>();
const currentSlide = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

const goToSlide = (i: number) => { currentSlide.value = i; };

onMounted(() => {
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % props.slides.length;
  }, 5000);
});
onUnmounted(() => { if (timer) clearInterval(timer); });
</script>
