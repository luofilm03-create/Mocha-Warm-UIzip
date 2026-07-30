<template>
  <div class="relative w-full overflow-hidden" style="height:58vh; min-height:380px; max-height:500px;">
    <div
      v-for="(slide, index) in slides"
      :key="slide.id"
      class="absolute inset-0 transition-opacity duration-700"
      :style="{ opacity: currentSlide === index ? 1 : 0, zIndex: currentSlide === index ? 1 : 0 }"
    >
      <!-- Cinematic dark gradient backdrop -->
      <div class="absolute inset-0" :style="{ background: slide.backdropGradient }" />
      <!-- Radial colour glow -->
      <div class="absolute inset-0" :style="{ background: `radial-gradient(ellipse 70% 55% at 65% 90%, ${slide.glowColor} 0%, transparent 70%)` }" />
      <!-- Left-to-right content fade -->
      <div class="absolute inset-0" style="background:linear-gradient(95deg,rgba(7,12,23,0.78) 0%,rgba(7,12,23,0.28) 55%,transparent 100%);" />
      <!-- Bottom page fade -->
      <div class="absolute inset-0" style="background:linear-gradient(to top,hsl(224,52%,6%) 0%,transparent 38%);" />

      <!-- Content -->
      <div class="relative h-full flex flex-col justify-end pb-9 px-7 z-10">
        <h1
          class="text-white font-black leading-none mb-3"
          style="font-size:clamp(3rem,8vw,5.5rem); letter-spacing:0.06em; text-shadow:0 3px 20px rgba(0,0,0,0.85);"
        >{{ slide.title }}</h1>

        <div class="flex items-center gap-2 mb-3 flex-wrap">
          <span class="px-2.5 py-0.5 rounded-sm text-[11px] font-bold" style="background:hsl(var(--primary)); color:hsl(var(--primary-foreground));">独播</span>
          <span
            v-for="tag in slide.tags.filter((t:string) => t !== '独播')"
            :key="tag"
            class="text-white/60 text-xs"
          >{{ tag }}</span>
        </div>

        <p class="text-white/65 text-[13px] leading-relaxed max-w-lg line-clamp-2 mb-1">{{ slide.cast }}</p>

        <div class="flex items-center gap-3 mt-4">
          <div v-if="slide.isNew" class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 text-[9px] font-black rounded-sm tracking-widest" style="background:hsl(var(--accent)); color:hsl(var(--accent-foreground));">NEW</span>
            <span class="text-[12px] font-semibold" style="color:hsl(var(--accent));">{{ slide.newLabel }}</span>
          </div>
          <button
            class="flex items-center gap-2 px-6 py-2 rounded text-sm font-medium text-white/90 transition-all hover:bg-white/20"
            style="background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.18);"
          >
            <Play :size="13" class="fill-white" />播放
          </button>
        </div>
      </div>
    </div>

    <!-- Volume -->
    <button class="absolute bottom-7 right-5 z-20 w-8 h-8 flex items-center justify-center text-white/35 hover:text-white/65 transition-colors">
      <Volume2 :size="17" />
    </button>

    <!-- Dots -->
    <div class="absolute bottom-3.5 left-7 flex items-center gap-1.5 z-20">
      <button
        v-for="(_, i) in slides" :key="i"
        @click="goToSlide(i)"
        class="rounded-full transition-all duration-300"
        :style="currentSlide===i ? 'width:18px;height:5px;background:hsl(var(--primary));' : 'width:5px;height:5px;background:rgba(255,255,255,0.25);'"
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
onMounted(() => { timer = setInterval(() => { currentSlide.value = (currentSlide.value + 1) % props.slides.length; }, 5500); });
onUnmounted(() => { if (timer) clearInterval(timer); });
</script>
