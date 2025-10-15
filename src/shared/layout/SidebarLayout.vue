<script setup lang="ts">
import {SidebarInset, SidebarProvider} from "@/shared/components/ui/sidebar";
import {TooltipProvider} from "@/shared/components/ui/tooltip";
import AppSidebar from "@/modules/app/components/AppSidebar.vue";
import AppHeader from "@/modules/app/components/AppHeader.vue";
</script>

<template>
  <SidebarProvider>
    <TooltipProvider>
      <AppSidebar>
        <template #header>
          <slot name="sidebar-header"/>
        </template>
        <template #content>
          <slot name="sidebar-content"/>
        </template>
        <template #footer>
          <slot name="sidebar-footer"/>
        </template>
      </AppSidebar>

      <SidebarInset>
        <AppHeader/>
        <main class="flex flex-1 flex-col gap-4 p-3 pt-0">
          <slot/>
        </main>
      </SidebarInset>

    </TooltipProvider>
  </SidebarProvider>
</template>
