<template>
  <div v-if="recipe" class="recipe-detail">
    <div class="recipe-header">
      <img :src="recipe.image" :alt="recipe.name" />
      <div class="header-info">
        <h1>{{ recipe.name }}</h1>
        <p class="meta">{{ recipe.category }} · {{ recipe.area }}</p>
        <div class="actions">
          <button class="btn-primary" @click="toggleFav">
            {{ isFavorite ? '❤️ Favorited' : '🤍 Favorite' }}
          </button>
          <div class="rating">
            <span
              v-for="n in 5"
              :key="n"
              class="star"
              :class="{ active: n <= currentRating }"
              @click="rate(n)"
            >★</span>
          </div>
        </div>
      </div>
    </div>

    <section class="ingredients-section">
      <h2>Ingredients</h2>
      <ul>
        <li v-for="ing in recipe.ingredients" :key="ing.name">
          <strong>{{ ing.measure }}</strong> {{ ing.name }}
        </li>
      </ul>
    </section>

    <section class="steps-section">
      <h2>Instructions</h2>
      <p v-for="(step, i) in steps" :key="i" class="step">{{ step }}</p>
    </section>
  </div>
  <p v-else class="loading">Loading recipe...</p>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000', withCredentials: true });
const route = useRoute();
const auth = useAuthStore();
const recipe = ref(null);

const steps = computed(() =>
  recipe.value?.instructions?.split('\n').filter(s => s.trim()) || []
);

const isFavorite = computed(() =>
  auth.user?.favorites?.includes(route.params.id)
);

const currentRating = computed(() => {
  const r = auth.user?.ratings?.find(r => r.recipeId === route.params.id);
  return r?.score || 0;
});

function toggleFav() { auth.toggleFavorite(route.params.id); }
function rate(n) { auth.rateRecipe(route.params.id, n); }

onMounted(async () => {
  const { data } = await api.get(`/api/recipes/${route.params.id}`);
  recipe.value = data;
});
</script>

<style scoped>
.recipe-header { display: flex; gap: 2rem; margin-bottom: 2rem; flex-wrap: wrap; }
.recipe-header img { width: 350px; height: 250px; object-fit: cover; border-radius: var(--radius); }
.header-info { flex: 1; }
.header-info h1 { font-size: 2rem; margin-bottom: 0.5rem; }
.meta { color: var(--text-secondary); margin-bottom: 1rem; }
.actions { display: flex; align-items: center; gap: 1.5rem; }
.rating { font-size: 1.5rem; }
.star { color: var(--text-secondary); cursor: pointer; }
.star.active { color: var(--accent-yellow); }

.ingredients-section, .steps-section { margin-bottom: 2rem; }
h2 { margin-bottom: 1rem; color: var(--accent-warm); }
ul { list-style: none; }
li { padding: 0.4rem 0; border-bottom: 1px solid var(--bg-card); }
.step { margin-bottom: 0.8rem; line-height: 1.6; color: var(--text-secondary); }
.loading { text-align: center; color: var(--text-secondary); margin-top: 3rem; }
</style>
