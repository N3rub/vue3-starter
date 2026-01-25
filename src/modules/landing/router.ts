import { type RouteRecordRaw } from 'vue-router';

const ROUTES: RouteRecordRaw = {
    path: '/',
    component: () => import('@/modules/landing/pages/LandingPage.vue'),
    children: [
        // Children routes for landing module
    ]
};

export default ROUTES;
