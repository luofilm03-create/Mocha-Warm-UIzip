<template>
  <div
    class="relative w-full overflow-hidden"
    style="height: 58vh; min-height: 380px; max-height: 520px;"
  >
    <!-- Slides -->
    <div
      v-for="(slide, index) in slides"
      :key="slide.id"
      class="absolute inset-0 transition-opacity duration-700 ease-out"
      :style="{ opacity: currentSlide === index ? 1 : 0, zIndex: currentSlide === index ? 1 : 0 }"
    >
      <!-- Warm soft gradient backdrop -->
      <div class="absolute inset-0" :style="{ background: slide.warmGradient }" />

      <!-- Soft noise texture for depth -->
      <div
        class="absolute inset-0 opacity-[0.04]"
        style="background-image: url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%221%22/></svg>');
                background-repeat: repeat;"
      />

      <!-- Left-fade vignette (content legibility) -->
      <div
        class="absolute inset-0"
        style="background: linear-gradient(100deg, rgba(247,243,236,0.55) 0%, rgba(247,243,236,0.15) 55%, transparent 100%);"
      />
      <!-- Bottom fade into page background -->
      <div
        class="absolute inset-0"
        style="background: linear-gradient(to top, hsl(38,40%,96%) 0%, transparent 40%);"
      />

      <!-- Decorative blurred blob (soft glow) -->
      <div
        class="absolute rounded-full pointer-events-none"
        :style="{
          width: '520px', height: '420px',
          top: '-80px', left: '-60px',
          background: slide.blobColor,
          filter: 'blur(100px)',
          opacity: 0.38,
        }"
      />

      <!-- Content -->
      <div class="relative h-full flex flex-col justify-end pb-10 px-8 z-10">
        <!-- Large warm title -->
        <h1
          class="font-black leading-none mb-3"
          style="font-size: clamp(3.2rem, 8vw, 5.5rem); letter-spacing: 0.04em; color: hsl(25,35%,16%); text-shadow: 0 2px 16px rgba(200,140,80,0.18);"
        >
          {{ slide.title }}
        </h1>

        <!-- Tag pills -->
        <div class="flex items-center gap-2 mb-3 flex-wrap">
          <span
            class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style="background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); box-shadow: 0 2px 8px rgba(217,118,64,0.28);"
          >独播</span>
          <span
            v-for="tag in slide.tags.filter((t: string) => t !== '独播')"
            :key="tag"
            class="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
            style="background: rgba(247,243,236,0.6); color: hsl(25,30%,35%); border: 1px solid hsl(34,28%,84%);"
          >{{ tag }}</span>
        </div>

        <!-- Cast -->
        <p class="text-sm leading-relaxed max-w-lg mb-1 line-clamp-2" style="color: hsl(25,25%,42%);">
          {{ slide.cast }}
        </p>

        <!-- NEW + Play -->
        <div class="flex items-center gap-3 mt-4">
          <div v-if="slide.isNew" class="flex items-center gap-1.5">
            <span
              class="px-1.5 py-0.5 text-[9px] font-black rounded-md leading-none tracking-widest"
              style="background: hsl(var(--accent)); color: hsl(25,35%,12%);"
            >NEW</span>
            <span class="text-[12px] font-semibold" style="color: hsl(var(--accent));">{{ slide.newLabel }}</span>
          </div>

          <button
            class="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all hover:scale-[1.03]"
            style="background: hsl(var(--primary)); color: #fff; box-shadow: 0 4px 16px rgba(217,118,64,0.32);"
          >
            <Play :size="13" class="fill-white" />
            播放
          </button>
        </div>
      </div>
    </div>

    <!-- Volume -->
    <button
      class="absolute bottom-8 right-6 z-20 w-8 h-8 flex items-center justify-center rounded-full transition-all hover:scale-110"
      style="background: rgba(247,243,236,0.55); border: 1px solid hsl(34,28%,85%); color: hsl(25,25%,50%);"
    >
      <Volume2 :size="15" />
    </button>

    <!-- Dots -->
    <div class="absolute bottom-4 left-8 flex items-center gap-1.5 z-20">
      <button
        v-for="(_, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        class="rounded-full transition-all duration-300"
        :style="currentSlide === index
          ? 'width:20px; height:6px; background:hsl(var(--primary)); box-shadow:0 2px 6px rgba(217,118,64,0.4);'
          : 'width:6px; height:6px; background:hsl(34,28%,78%);'"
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
