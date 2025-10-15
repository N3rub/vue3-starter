<script lang="ts" setup>
import {SidebarMenuSubButton, SidebarMenuSubItem} from "@/shared/components/ui/sidebar";
import type {RouteRecord, RouteRecordRaw} from "vue-router";

defineProps<{ route: RouteRecord | RouteRecordRaw }>()
</script>

<template>
  <SidebarMenuSubItem v-if="!route.meta?.hidden" class="mr-0 pr-0">
    <SidebarMenuSubButton as-child>
      <RouterLink :to="route" active-class="bg-sidebar-primary text-sidebar-primary-foreground">
        <component v-if="route.meta?.icon" :is="route.meta?.icon" />
        <span>{{ route.meta?.title }}</span>
      </RouterLink>
    </SidebarMenuSubButton>
  </SidebarMenuSubItem>
</template>

<style scoped>

</style>
