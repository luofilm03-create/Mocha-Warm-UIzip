<template>
  <AppLayout>
    <div class="py-5 px-5">
      <h1 class="text-xl font-bold text-foreground mb-5">动漫</h1>
      <MovieRow title="热播动漫" :movies="featuredRow" />
      <MovieRow title="国产动漫" :movies="recommendedRow" />
      <MovieRow title="日本动漫" :movies="featuredRow.slice(0, 6)" />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import MovieRow from '../components/MovieRow.vue';
import { featuredRow, recommendedRow } from '../data/movies';
</script>
