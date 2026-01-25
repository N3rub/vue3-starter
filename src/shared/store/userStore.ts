import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core';

import type { User } from '@/modules/auth/types/user';

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref<User | null>(null);
  const token = useStorage<string | null>('authToken', null); // Persists in localStorage

  // Getters
  const isLoggedIn = computed(() => !!token.value && !!user.value);

  // Actions
  function setUser(userData: User | null) {
    user.value = userData;
  }

  function setToken(newToken: string | null) {
    token.value = newToken;
  }

  function clearUser() {
    user.value = null;
    token.value = null;
  }

  return {
    // State
    user,
    token,

    // Getters
    isLoggedIn,

    // Actions
    setUser,
    setToken,
    clearUser,
  };
});
