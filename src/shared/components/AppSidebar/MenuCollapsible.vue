<script lang="ts" setup>

import {SidebarMenuAction, SidebarMenuSub} from "@/shared/components/ui/sidebar";
import MenuItem from "@/shared/components/AppSidebar/MenuItem.vue";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/shared/components/ui/collapsible";
import MenuSubItem from "@/shared/components/AppSidebar/MenuSubItem.vue";
import {ChevronRightIcon} from "lucide-vue-next";
import {type RouteRecord, type RouteRecordRaw, useRoute} from "vue-router";
import {useRouteSegmentActive} from "@/shared/composables/useRouteSegmentActive.ts";

const props = defineProps<{ route: RouteRecord | RouteRecordRaw }>()

const { isActive } = useRouteSegmentActive(props.route.path)
</script>

<template>
  <Collapsible :defaultOpen="isActive">
    <MenuItem :route="route">
      <template v-if="route.children?.length">
        <CollapsibleTrigger as-child>
          <SidebarMenuAction class="data-[state=open]:rotate-90">
            <ChevronRightIcon class="text-red"/>
            <span class="sr-only">Toggle</span>
          </SidebarMenuAction>
        </CollapsibleTrigger>

        <CollapsibleContent as-child>
          <SidebarMenuSub class="mr-0 pr-0">
            <template v-for="sroute in route.children" :key="<string>(sroute.meta?.title)">
              <MenuSubItem v-if="!sroute.meta?.sidebarHidden" :route="sroute"/>
            </template>
          </SidebarMenuSub>
        </CollapsibleContent>
      </template>
    </MenuItem>
  </Collapsible>
</template>

<style scoped>

</style>
