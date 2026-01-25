// /modules/Administration/router/index.ts
import { type RouteRecordRaw } from 'vue-router';

import AuthLayout from '@/modules/auth/layout/AuthLayout.vue';
import LoginPage from "@/modules/auth/pages/LoginPage.vue";
import LogoutPage from "@/modules/auth/pages/LogoutPage.vue";
import SignupPage from "@/modules/auth/pages/SignupPage.vue";
import DashboardPage from "@/modules/app/pages/DashboardPage.vue";
import AppLayout from "@/modules/app/layout/AppLayout.vue";
import {LogInIcon, LogOutIcon} from "lucide-vue-next";
import HomePage from "@/modules/app/pages/HomePage.vue";
import TestOne from "@/modules/app/pages/TestOne.vue";
import Test from "@/modules/app/pages/Test.vue";

export const BASE_ROUTE: RouteRecordRaw = {
  path: '',
  redirect: { name: 'app-dashboard' }
}

export const DASHBOARD_ROUTE: RouteRecordRaw = {
  path: 'dashboard',
  name: 'app-dashboard',
  component: DashboardPage,
  meta: {
    title: "Dashboard",
    breadcrumb: "Dashboard",
    icon: LogOutIcon,
  }
}

export const HOME_ROUTE: RouteRecordRaw = {
  path: 'home',
  name: 'app-home',
  component: HomePage,
  meta: {
    title: "Home",
    breadcrumb: "Home",
    icon: LogInIcon,
  }
}

export const TEST_NESTED_ROUTE: RouteRecordRaw = {
  path: 'nested',
  name: 'app-test-home',
  component: TestOne,
  meta: {
    title: "TestOne",
    breadcrumb: "TestOne",
    icon: LogInIcon,
  }
}

export const TEST_ROUTE: RouteRecordRaw = {
  path: 'test',
  name: 'app-test',
  children: [
    TEST_NESTED_ROUTE
  ],
  component: Test,
  meta: {
    title: "Test",
    breadcrumb: "Test",
    icon: LogInIcon,
  }
}

export const ROUTES: RouteRecordRaw = {
  path: '/app',
  component: AppLayout,
  meta: { requiresAuth: true },
  children: [
    BASE_ROUTE,
    DASHBOARD_ROUTE,
    HOME_ROUTE,
    TEST_ROUTE
  ],
}

export default ROUTES;
