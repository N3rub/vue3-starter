<script setup lang="ts">
import { Languages } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { useLanguage, type SupportedLanguage } from '@/shared/composables/useLanguage';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';

const { setLanguage } = useLanguage();
const { t, availableLocales } = useI18n();

const handleLanguageChange = (lang: string) => {
  setLanguage(lang as SupportedLanguage);
};
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" size="icon">
        <Languages class="h-[1.2rem] w-[1.2rem]" />
        <span class="sr-only">{{ t('common.actions.change_language') }}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem
        v-for="locale in availableLocales"
        :key="locale"
        @click="handleLanguageChange(locale)"
      >
        {{ t('_language_name', {}, { locale }) }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
