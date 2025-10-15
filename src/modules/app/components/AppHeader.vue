<script setup lang="ts">
import {computed, watch} from 'vue';
import {useRoute, type RouteLocationMatched} from 'vue-router';
import { SidebarTrigger } from "@/shared/components/ui/sidebar";
import { Separator } from "@/shared/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/shared/components/ui/breadcrumb";

const route = useRoute();

const breadcrumbs = computed(() => {
  return route.matched.filter(
    (item: RouteLocationMatched) => item.meta && item.meta.breadcrumb
  ).map((item: RouteLocationMatched) => ({
    icon: item.meta.icon,
    text: item.meta.breadcrumb as string,
    path: item.path,
  }));
});
import {HomeIcon} from "lucide-vue-next";
</script>

<template>
  <header class="flex h-16 shrink-0 items-center gap-2">
    <div class="flex items-center gap-2 px-4">
      <SidebarTrigger class="-ml-1" />
      <Separator orientation="vertical" class="mr-2 !h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <template v-for="(crumb, index) in breadcrumbs" :key="crumb.path">
            <BreadcrumbItem class="select-none">
              <RouterLink v-if="index < breadcrumbs.length - 1" :to="crumb.path" class="flex gap-2 items-center">
                <component :is="crumb?.icon" :size="18"/>
                <span>{{ crumb.text }}</span>
              </RouterLink>
              <BreadcrumbPage v-else class="flex gap-2 items-center text-primary font-bold">
                <component :is="crumb?.icon" :size="18"/>
                <span>{{ crumb.text }}</span>
              </BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator v-if="index < breadcrumbs.length - 1" />
          </template>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  </header>
</template>

<style scoped>

</style>
