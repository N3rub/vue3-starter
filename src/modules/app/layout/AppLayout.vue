<script setup lang="ts">
import SidebarLayout from "@/shared/layout/SidebarLayout.vue";
import NavMain from "@/shared/components/AppSidebar/NavMain.vue";
import ROUTES from "@/modules/app/router";
import NavUser from "@/shared/components/AppSidebar/NavUser.vue";
import NavSecondary from "@/shared/components/AppSidebar/NavSecondary.vue";
import type {RouteRecordRaw} from "vue-router";

const mainRoutes = (<RouteRecordRaw[]>ROUTES.children).filter((r)=>r.path!=='');

</script>

<template>
  <SidebarLayout>
    <template #sidebar-content>
      <NavMain :routes="mainRoutes"/>
      <NavSecondary :routes="mainRoutes" class="mt-auto"/>
    </template>
    <template #sidebar-footer>
      <NavUser :user="{name: 'shadcn',email: 'm@example.com',avatar: '/favicon.ico'}"/>
    </template>
    <Transition name="fade">
      <RouterView/>
    </Transition>
  </SidebarLayout>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
