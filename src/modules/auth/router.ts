// /modules/Administration/router/index.ts
import { type RouteRecordRaw } from 'vue-router';

import AuthLayout from '@/modules/auth/layout/AuthLayout.vue';
import LoginPage from "@/modules/auth/pages/LoginPage.vue";
import LogoutPage from "@/modules/auth/pages/LogoutPage.vue";
import SignupPage from "@/modules/auth/pages/SignupPage.vue";

export const BASE_ROUTE: RouteRecordRaw = {
  path: '',
  redirect: { name: 'login' }
}

export const LOGIN_ROUTE: RouteRecordRaw = {
  path: 'login',
  name: 'login',
  component: LoginPage,
}

export const LOGOUT_ROUTE: RouteRecordRaw = {
  path: 'logout',
  name: 'logout',
  component: LogoutPage,
}

export const SIGNUP_ROUTE: RouteRecordRaw = {
  path: 'signup',
  name: 'signup',
  component: SignupPage,
}

export const ROUTES: RouteRecordRaw = {
  path: '/auth',
  component: AuthLayout,
  meta: { requiresAuth: false },
  children: [
    BASE_ROUTE,
    LOGIN_ROUTE,
    LOGOUT_ROUTE,
    SIGNUP_ROUTE,
  ],
}

export default ROUTES;
