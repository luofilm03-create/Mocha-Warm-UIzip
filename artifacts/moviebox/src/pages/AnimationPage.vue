<template>
  <AppLayout>
    <div class="py-8 px-6">
      <h1 class="text-4xl font-bold text-foreground mb-8">Animation</h1>
      
      <MovieRow 
        title="Animated Movies" 
        :movies="sitcoms.slice(0, 6)" 
      />

      <MovieRow 
        title="Animated Series" 
        :movies="sitcoms.slice(6)" 
      />

      <MovieRow 
        title="Family Favorites" 
        :movies="sitcoms" 
      />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import MovieRow from '../components/MovieRow.vue';
import { sitcoms } from '../data/movies';
</script>
