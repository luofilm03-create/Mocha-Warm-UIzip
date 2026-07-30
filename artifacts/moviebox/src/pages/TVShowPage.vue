<template>
  <AppLayout>
    <div class="py-5 px-5">
      <h1 class="text-xl font-bold text-foreground mb-5">电视剧</h1>
      <MovieRow title="热播剧集" :movies="featuredRow" />
      <MovieRow title="古装剧" :movies="recommendedRow" />
      <MovieRow title="都市剧" :movies="featuredRow.slice(0, 7)" />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '../components/AppLayout.vue';
import MovieRow from '../components/MovieRow.vue';
import { featuredRow, recommendedRow } from '../data/movies';
</script>
