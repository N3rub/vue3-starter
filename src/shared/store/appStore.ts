import { defineStore } from 'pinia';
import { ref } from 'vue'; // Importamos 'ref' si usamos Setup Store

export const useAppStore = defineStore('shared', () => {
  const isLoading = ref(false);

  function setLoading(value: boolean) {
    isLoading.value = value;
  }

  return {
    isLoading,
    setLoading,
  };
});

export default useAppStore;
