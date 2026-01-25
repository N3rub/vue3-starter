import { useStorage } from '@vueuse/core';
import { i18n } from '@/i18n';
import type { Ref } from 'vue';

export type SupportedLanguage = 'es' | 'en';

const language: Ref<SupportedLanguage> = useStorage<SupportedLanguage>('app-language', 'es');

/**
 * Composable to manage the application's language.
 */
export function useLanguage() {
  /**
   * Sets the current language for the application.
   * @param lang The new language to set ('es' or 'en').
   */
  function setLanguage(lang: SupportedLanguage) {
    language.value = lang;
    if (i18n.global.locale) {
      i18n.global.locale.value = lang;
    }
  }

  /**
   * Initializes the application's language based on persisted state or browser settings.
   * This should be called once when the app starts.
   */
  function initializeLanguage() {
    // @vueuse/core's useStorage already handles loading from localStorage.
    // We just need to set the i18n locale to the initial value.
    setLanguage(language.value);
  }

  return {
    language,
    setLanguage,
    initializeLanguage,
  };
}
