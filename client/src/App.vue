<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/" class="logo">🍽️ What to Eat</router-link>
      <div class="nav-actions">
        <router-link v-if="auth.user" to="/profile" class="nav-link">Profile</router-link>
        <button v-if="!auth.user" class="btn-primary" @click="auth.login()">Login with Google</button>
        <button v-else class="btn-secondary" @click="auth.logout()">Logout</button>
      </div>
    </nav>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from './stores/auth';

const auth = useAuthStore();
onMounted(() => auth.fetchUser());
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--bg-card);
}
.logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-primary);
}
.nav-actions { display: flex; align-items: center; gap: 1rem; }
.nav-link { color: var(--text-secondary); font-weight: 500; }
.nav-link:hover { color: var(--text-primary); }
.container { max-width: 1100px; margin: 2rem auto; padding: 0 1.5rem; }
</style>
