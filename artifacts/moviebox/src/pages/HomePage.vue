<template>
  <AppLayout>
    <HeroCarousel :slides="heroSlides" />
    <MovieRow
      title="热播推荐"
      :movies="featuredRow"
      more-link="#"
    />
    <MovieRow
      title="猜你在追"
      :movies="recommendedRow"
      more-link="#"
      more-text="去桃花盛开的地方2"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import HeroCarousel from '../components/HeroCarousel.vue';
import MovieRow from '../components/MovieRow.vue';
import { heroSlides, featuredRow, recommendedRow } from '../data/movies';
</script>
