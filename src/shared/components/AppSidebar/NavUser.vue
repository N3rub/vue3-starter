<script lang="ts" setup>

import {SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar} from "@/shared/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu";
import {Avatar, AvatarFallback, AvatarImage} from "@/shared/components/ui/avatar";
import {BadgeCheckIcon, BellIcon, ChevronsUpDownIcon, LogOutIcon,} from "lucide-vue-next"
import {computed} from "vue";

const props = defineProps<{
  user: {
    name: string
    email: string
    avatar: string
  }
}>()

const {isMobile} = useSidebar()

const initials = computed(() => {
  // Return an empty string if username is empty or null
  if (!props.user.name) return '';

  return props.user.name
    .split(' ') // 1. Split the string into an array of names
    .map(name => name[0]) // 2. Get the first character of each name
    .join('') // 3. Join the characters back into a string
    .toUpperCase(); // 4. Convert to uppercase
});
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <SidebarMenuButton
            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            size="lg"
          >
            <Avatar class="h-8 w-8 rounded-lg">
              <AvatarImage :alt="user.name" :src="user.avatar"/>
              <AvatarFallback class="rounded-lg">
                {{ initials }}
              </AvatarFallback>
            </Avatar>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-semibold">{{ user.name }}</span>
              <span class="truncate text-xs">{{ user.email }}</span>
            </div>
            <ChevronsUpDownIcon class="ml-auto size-4"/>
          </SidebarMenuButton>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          :side="isMobile ? 'bottom' : 'right'"
          :side-offset="4"
          align="end"
          class="w-[--reka-dropdown-menu-trigger-width] min-w-56 rounded-lg"
        >
          <DropdownMenuLabel class="p-0 font-normal">
            <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar class="h-8 w-8 rounded-lg">
                <AvatarImage :alt="user.name" :src="user.avatar"/>
                <AvatarFallback class="rounded-lg">
                  {{ initials }}
                </AvatarFallback>
              </Avatar>
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-semibold">{{ user.name }}</span>
                <span class="truncate text-xs">{{ user.email }}</span>
              </div>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator/>

          <DropdownMenuGroup>
            <DropdownMenuItem>
              <BadgeCheckIcon/>
              <RouterLink to="/account">
                Account
              </RouterLink>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BellIcon/>
              <RouterLink to="/notifications">
                Notifications
              </RouterLink>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator/>

          <DropdownMenuItem>
            <LogOutIcon/>
            <RouterLink to="/logout">
              Log out
            </RouterLink>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</template>

<style scoped>

</style>
