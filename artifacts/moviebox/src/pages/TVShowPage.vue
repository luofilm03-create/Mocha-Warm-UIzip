<template>
  <AppLayout>
    <div class="py-8 px-6">
      <h1 class="text-4xl font-bold text-foreground mb-8">TV Shows</h1>
      
      <MovieRow 
        title="Popular Series" 
        :movies="popularSeries" 
      />

      <MovieRow 
        title="Trending Now" 
        :movies="popularSeries.slice().reverse()" 
      />

      <MovieRow 
        title="New Releases" 
        :movies="popularSeries.slice(3, 9)" 
      />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import MovieRow from '../components/MovieRow.vue';
import { popularSeries } from '../data/movies';
</script>
