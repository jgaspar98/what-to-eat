import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Recipe from '../views/Recipe.vue';
import Profile from '../views/Profile.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/recipe/:id', component: Recipe },
  { path: '/profile', component: Profile },
];

export default createRouter({ history: createWebHistory(), routes });
