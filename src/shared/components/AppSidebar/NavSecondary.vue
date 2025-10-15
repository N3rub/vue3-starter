<script setup lang="ts">

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton,
  SidebarMenuItem
} from "@/shared/components/ui/sidebar";
import type {RouteRecord, RouteRecordRaw} from "vue-router";

const props = defineProps<{
  title?: string,
  routes?: (RouteRecord|RouteRecordRaw)[]
}>()

</script>

<template>
  <SidebarGroup v-if="routes && routes.length > 0">
    <SidebarGroupLabel v-if="title">{{ title }}</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="route in routes" :key="route.path">
        <SidebarMenuButton as-child size="sm">
          <RouterLink :to="route.path">
            <component :is="route.meta.icon" />
            <span>{{ route.meta.title }}</span>
          </RouterLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>

<style scoped>

</style>
