<template>
  <AppLayout>
    <div class="py-8 px-6">
      <h1 class="text-4xl font-bold text-foreground mb-8">Movies</h1>
      
      <MovieRow 
        title="Popular Movies" 
        :movies="popularMovies" 
      />

      <MovieRow 
        title="Action & Adventure" 
        :movies="popularMovies.slice(2, 8)" 
      />

      <MovieRow 
        title="Drama" 
        :movies="popularMovies.slice().reverse()" 
      />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import MovieRow from '../components/MovieRow.vue';
import { popularMovies } from '../data/movies';
</script>
