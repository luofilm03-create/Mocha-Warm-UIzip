<template>
  <div class="min-h-screen bg-background">
    <AppSidebar />
    
    <div class="ml-[100px] flex flex-col min-h-screen">
      <AppHeader />
      
      <main class="flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from './AppSidebar.vue';
import AppHeader from './AppHeader.vue';
</script>
