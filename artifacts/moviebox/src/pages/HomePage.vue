<template>
  <AppLayout>
    <!-- Hero Carousel -->
    <HeroCarousel :slides="heroSlides" />

    <!-- Popular Movie Row -->
    <MovieRow 
      title="Popular Movie" 
      :movies="popularMovies" 
      more-link="#" 
    />

    <!-- Popular Series Row -->
    <MovieRow 
      title="Popular Series" 
      :movies="popularSeries" 
      more-link="#" 
    />

    <!-- Sitcom Row -->
    <MovieRow 
      title="Sitcom" 
      :movies="sitcoms" 
      more-link="#" 
    />
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import HeroCarousel from '../components/HeroCarousel.vue';
import MovieRow from '../components/MovieRow.vue';
import { heroSlides, popularMovies, popularSeries, sitcoms } from '../data/movies';
</script>
