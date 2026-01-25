import { createApp, markRaw } from 'vue';
import { createPinia } from 'pinia';
import { useLanguage } from '@/shared/composables/useLanguage';
import App from '@/App.vue';
import router from '@/router.ts';
import { i18n } from '@/i18n';

// Initialize language settings
const { initializeLanguage } = useLanguage();
initializeLanguage();

const app = createApp(App);
const pinia = createPinia();

pinia.use(({ store }) => {
  store.router = markRaw(router);
});

app.use(pinia);
app.use(router);
app.use(i18n);

router.isReady().then(() => app.mount('#app'));
