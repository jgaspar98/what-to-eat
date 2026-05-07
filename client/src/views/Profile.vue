<template>
  <div v-if="auth.user" class="profile">
    <div class="profile-header">
      <img :src="auth.user.avatar" alt="avatar" class="avatar" />
      <div>
        <h1>{{ auth.user.name }}</h1>
        <p>{{ auth.user.email }}</p>
      </div>
    </div>

    <section class="favorites">
      <h2>⭐ Favorite Recipes</h2>
      <p v-if="!favorites.length" class="empty">No favorites yet. Start exploring recipes!</p>
      <div class="recipe-grid">
        <router-link
          v-for="fav in favorites"
          :key="fav.id"
          :to="`/recipe/${fav.id}`"
          class="recipe-card"
        >
          <img :src="fav.image" :alt="fav.name" />
          <div class="card-body"><h3>{{ fav.name }}</h3></div>
        </router-link>
      </div>
    </section>
  </div>
  <div v-else class="login-prompt">
    <p>Please log in to view your profile.</p>
    <button class="btn-primary" @click="auth.login()">Login with Google</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000', withCredentials: true });
const auth = useAuthStore();
const favorites = ref([]);

onMounted(async () => {
  if (!auth.user?.favorites?.length) return;
  const fetches = auth.user.favorites.map(id => api.get(`/api/recipes/${id}`));
  const results = await Promise.all(fetches);
  favorites.value = results.map(r => r.data);
});
</script>

<style scoped>
.profile-header { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem; }
.avatar { width: 80px; height: 80px; border-radius: 50%; }
.profile-header h1 { margin-bottom: 0.3rem; }
.profile-header p { color: var(--text-secondary); }

.favorites h2 { margin-bottom: 1rem; }
.empty { color: var(--text-secondary); }

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}
.recipe-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
  color: var(--text-primary);
  transition: transform 0.2s;
}
.recipe-card:hover { transform: translateY(-4px); }
.recipe-card img { width: 100%; height: 150px; object-fit: cover; }
.card-body { padding: 0.8rem; }
.card-body h3 { font-size: 0.9rem; }

.login-prompt { text-align: center; margin-top: 4rem; }
.login-prompt p { margin-bottom: 1rem; color: var(--text-secondary); }
</style>
