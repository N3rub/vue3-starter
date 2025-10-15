<script lang="ts" setup>
import {SidebarGroup, SidebarGroupLabel, SidebarMenu,} from "@/shared/components/ui/sidebar";
import {type RouteRecordRaw, useRouter} from "vue-router";
import MenuItem from "@/shared/components/AppSidebar/MenuItem.vue";
import MenuCollapsible from "@/shared/components/AppSidebar/MenuCollapsible.vue";
import {onMounted} from "vue";

const router = useRouter();

const props = defineProps<{
  title?: string
  routes?: RouteRecordRaw[]
}>()

</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel v-if="title">{{ title }}</SidebarGroupLabel>
    <SidebarMenu v-if="routes && routes.length > 0">
      <template v-for="(route, index) in routes" :key="index">
        <template v-if="!route.meta?.sidebarHidden">
          <MenuCollapsible v-if="route.children" :route="route"/>
          <MenuItem v-else-if="!route.meta?.hidden" :route="route"/>
        </template>
      </template>
    </SidebarMenu>
  </SidebarGroup>
</template>
