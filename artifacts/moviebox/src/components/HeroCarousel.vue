<template>
  <div class="relative w-full h-[500px] overflow-hidden">
    <!-- Slides -->
    <div 
      class="relative w-full h-full transition-transform duration-500 ease-out"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
    >
      <div 
        v-for="(slide, index) in slides" 
        :key="slide.id"
        class="absolute top-0 left-0 w-full h-full"
        :style="{ left: `${index * 100}%` }"
      >
        <!-- Background Gradient -->
        <div 
          class="absolute inset-0 bg-gradient-to-br"
          :style="{ backgroundImage: gradients[index % gradients.length] }"
        />
        
        <!-- Overlay Gradient -->
        <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <!-- Content -->
        <div class="relative h-full flex items-end pb-16 px-12">
          <div class="max-w-2xl">
            <h1 class="text-5xl font-bold text-white mb-4 drop-shadow-lg">
              {{ slide.title }}
            </h1>
            <div class="flex items-center gap-3 mb-4">
              <span class="text-white/90 text-lg font-medium">{{ slide.year }}</span>
              <span class="text-white/50">•</span>
              <div class="flex gap-2">
                <span 
                  v-for="genre in slide.genres" 
                  :key="genre"
                  class="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white font-medium"
                >
                  {{ genre }}
                </span>
              </div>
            </div>
            <p class="text-white/80 text-base leading-relaxed max-w-xl">
              {{ slide.overview }}
            </p>
            
            <!-- Play Button -->
            <button class="mt-6 flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-primary/30 hover:scale-105">
              <Play :size="20" class="fill-current" />
              Watch Now
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Arrows -->
    <button 
      @click="prevSlide"
      class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
    >
      <ChevronLeft :size="24" />
    </button>
    <button 
      @click="nextSlide"
      class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
    >
      <ChevronRight :size="24" />
    </button>

    <!-- Pagination Dots -->
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
      <button 
        v-for="(slide, index) in slides" 
        :key="slide.id"
        @click="goToSlide(index)"
        class="w-2 h-2 rounded-full transition-all"
        :class="currentSlide === index ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white/70'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { ChevronLeft, ChevronRight, Play } from 'lucide-vue-next';
import type { HeroSlide } from '../data/movies';

defineProps<{
  slides: HeroSlide[];
}>();

const currentSlide = ref(0);
const slides = defineProps<{ slides: HeroSlide[] }>().slides;
let autoplayInterval: number | null = null;

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)'
];

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length;
};

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length;
};

const goToSlide = (index: number) => {
  currentSlide.value = index;
};

const startAutoplay = () => {
  autoplayInterval = window.setInterval(() => {
    nextSlide();
  }, 5000);
};

const stopAutoplay = () => {
  if (autoplayInterval !== null) {
    clearInterval(autoplayInterval);
    autoplayInterval = null;
  }
};

onMounted(() => {
  startAutoplay();
});

onUnmounted(() => {
  stopAutoplay();
});
</script>
