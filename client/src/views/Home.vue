<template>
  <div class="home">
    <section class="hero">
      <h1>What's in your kitchen?</h1>
      <p>Add your available ingredients and we'll find recipes you can make.</p>
    </section>

    <div class="input-section">
      <div class="input-row">
        <input
          v-model="newIngredient"
          placeholder="Add an ingredient (e.g. chicken)"
          @keyup.enter="addIngredient"
        />
        <button class="btn-primary" @click="addIngredient">Add</button>
      </div>
      <div class="tags" v-if="ingredients.length">
        <span class="tag" v-for="(ing, i) in ingredients" :key="i">
          {{ ing }}
          <button class="tag-remove" @click="ingredients.splice(i, 1)">×</button>
        </span>
      </div>
      <button
        v-if="ingredients.length"
        class="btn-primary search-btn"
        @click="searchRecipes"
        :disabled="loading"
      >
        {{ loading ? 'Searching...' : '🔍 Find Recipes' }}
      </button>
    </div>

    <section v-if="recipes.length" class="results">
      <h2>Recipes you can make</h2>
      <div class="recipe-grid">
        <router-link
          v-for="recipe in recipes"
          :key="recipe.id"
          :to="`/recipe/${recipe.id}`"
          class="recipe-card"
        >
          <img :src="recipe.image" :alt="recipe.name" />
          <div class="card-body">
            <h3>{{ recipe.name }}</h3>
            <span class="match-badge">{{ recipe.matchPercentage }}% match</span>
          </div>
        </router-link>
      </div>
    </section>

    <p v-if="searched && !recipes.length && !loading" class="no-results">
      No recipes found with ≥70% ingredient match. Try adding more ingredients!
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000', withCredentials: true });

const newIngredient = ref('');
const ingredients = ref([]);
const recipes = ref([]);
const loading = ref(false);
const searched = ref(false);

function addIngredient() {
  const val = newIngredient.value.trim();
  if (val && !ingredients.value.includes(val)) {
    ingredients.value.push(val);
  }
  newIngredient.value = '';
}

async function searchRecipes() {
  loading.value = true;
  searched.value = true;
  try {
    const { data } = await api.post('/api/recipes/search', { ingredients: ingredients.value });
    recipes.value = data;
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.hero { text-align: center; margin-bottom: 2rem; }
.hero h1 { font-size: 2.2rem; margin-bottom: 0.5rem; }
.hero p { color: var(--text-secondary); font-size: 1.1rem; }

.input-section { max-width: 600px; margin: 0 auto 2rem; }
.input-row { display: flex; gap: 0.5rem; }
.input-row input { flex: 1; }

.tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
.tag {
  background: var(--bg-card);
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
.tag-remove {
  background: none;
  color: var(--accent-orange);
  font-size: 1.1rem;
  padding: 0;
}

.search-btn { margin-top: 1rem; width: 100%; padding: 0.8rem; font-size: 1rem; }

.results h2 { margin-bottom: 1rem; }
.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}
.recipe-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.2s;
  text-decoration: none;
  color: var(--text-primary);
}
.recipe-card:hover { transform: translateY(-4px); }
.recipe-card img { width: 100%; height: 180px; object-fit: cover; }
.card-body { padding: 1rem; }
.card-body h3 { font-size: 1rem; margin-bottom: 0.5rem; }
.match-badge {
  background: var(--accent-green);
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.no-results { text-align: center; color: var(--text-secondary); margin-top: 2rem; }
</style>
