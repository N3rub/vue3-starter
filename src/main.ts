import {createApp, markRaw} from 'vue'
import {createPinia} from 'pinia'

import App from '@/App.vue'
import router from '@/router.ts'

const app = createApp(App)

const pinia = createPinia()

pinia.use(({store}) => {
  store.router = markRaw(router);
})

app.use(pinia)
app.use(router)

router.isReady().then(() => app.mount('#app'));
