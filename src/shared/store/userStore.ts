import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import { type User } from '@/types/user'

const getMockUser = (): User => ({
  id: 1,
  name: "shadcn",
  email: "m@example.com",
  avatar: "/favicon.ico",
})

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null);
  const isLoggedIn = computed(() => !!user.value);

  const setUser = (userData: User | null) => {
    user.value = userData;
  };

  const clearUser = () => {
    user.value = null;
  };

  return { user, isLoggedIn, setUser, clearUser };
});
