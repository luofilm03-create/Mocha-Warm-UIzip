<template>
  <AppLayout>
    <div class="flex flex-col items-center justify-center min-h-[70vh] px-6">
      <div class="text-center">
        <div class="text-8xl font-bold text-primary mb-4">404</div>
        <h1 class="text-3xl font-bold text-foreground mb-4">Page Not Found</h1>
        <p class="text-muted-foreground mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <RouterLink 
          to="/" 
          class="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all hover:shadow-lg"
        >
          <Home :size="20" />
          Back to Home
        </RouterLink>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { Home } from 'lucide-vue-next';
import AppLayout from '../components/AppLayout.vue';
</script>
