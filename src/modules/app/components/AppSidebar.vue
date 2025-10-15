<script setup lang="ts">

import {
  Sidebar, SidebarContent, SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem, type SidebarProps
} from "@/shared/components/ui/sidebar";
import { Command } from "lucide-vue-next";

const props = withDefaults(defineProps<SidebarProps>(), {
  variant: "inset"
})

const { VITE_APP_TITLE } = import.meta.env

</script>

<template>
  <Sidebar>
    <SidebarHeader>
      <slot name="header">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" as-child>
              <RouterLink to="/">
                <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command/>
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight py-2">
                  <span class="truncate font-semibold">{{ VITE_APP_TITLE }}</span>
                </div>
              </RouterLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </slot>
    </SidebarHeader>

    <SidebarContent>
      <slot name="content"/>
    </SidebarContent>

    <SidebarFooter>
      <slot name="footer"/>
    </SidebarFooter>

  </Sidebar>
</template>
