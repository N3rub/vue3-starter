import {createRouter, createWebHistory, type RouteRecordRaw} from 'vue-router'
import NProgress from 'nprogress';
import '@/assets/css/progress.css';

import AUTH_ROUTES from '@/modules/auth/router';
import APP_ROUTES from "@/modules/app/router";
import LANDING_ROUTES from "@/modules/landing/router";
import useAppStore from "@/shared/store/appStore.ts";

const routes: RouteRecordRaw[] = [
  AUTH_ROUTES,
  APP_ROUTES,
  LANDING_ROUTES,
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: () => import('@/pages/404.vue'),
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  NProgress.start();
  const appStore = useAppStore();
  appStore.setLoading(true);
  next();
});

router.afterEach((to, from) => {
  const appStore = useAppStore();
  appStore.setLoading(false);
  NProgress.done();
})
export default router
