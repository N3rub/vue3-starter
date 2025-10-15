<script lang="ts" setup>

import {SidebarMenuButton, SidebarMenuItem} from "@/shared/components/ui/sidebar";
import type {RouteRecord, RouteRecordRaw} from "vue-router";

defineProps<{ route: RouteRecord | RouteRecordRaw }>()
</script>

<template>
  <SidebarMenuItem>
    <SidebarMenuButton as-child>
      <RouterLink :to="route" active-class="bg-sidebar-primary text-sidebar-primary-foreground">
        <component v-if="route.meta?.icon" :is="route.meta?.icon"/>
        <span>{{ route.meta?.title }}</span>
      </RouterLink>
    </SidebarMenuButton>
    <slot/>
  </SidebarMenuItem>
</template>
