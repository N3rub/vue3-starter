<script setup lang="ts">

import {useRoute} from "vue-router";

const route = useRoute();

</script>

<template>
  <div class="flex gap-2">
    <h1 class="font-bold">Test Page Content</h1>
    <RouterView/>
  </div>
</template>

<style scoped>

</style>
