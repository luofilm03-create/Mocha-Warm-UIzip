import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import './index.css';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('./pages/HomePage.vue'),
    },
    {
      path: '/tv-show',
      component: () => import('./pages/TVShowPage.vue'),
    },
    {
      path: '/movie',
      component: () => import('./pages/MoviesPage.vue'),
    },
    {
      path: '/animation',
      component: () => import('./pages/AnimationPage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('./pages/NotFoundPage.vue'),
    },
  ],
});

createApp(App).use(router).mount('#app');
