import { defineStore } from 'pinia';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000', withCredentials: true });

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null }),
  actions: {
    async fetchUser() {
      const { data } = await api.get('/auth/me');
      this.user = data;
    },
    login() {
      window.location.href = 'http://localhost:3000/auth/google';
    },
    async logout() {
      await api.post('/auth/logout');
      this.user = null;
    },
    async toggleFavorite(recipeId) {
      if (!this.user) return;
      const isFav = this.user.favorites.includes(recipeId);
      const { data } = isFav
        ? await api.delete(`/api/user/favorite/${recipeId}`)
        : await api.post(`/api/user/favorite/${recipeId}`);
      this.user.favorites = data.favorites;
    },
    async rateRecipe(recipeId, score) {
      if (!this.user) return;
      const { data } = await api.post(`/api/user/rate/${recipeId}`, { score });
      this.user.ratings = data.ratings;
    },
  },
});
