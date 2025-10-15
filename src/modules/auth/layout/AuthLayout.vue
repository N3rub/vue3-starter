<script setup lang="ts">

</script>

<template>
  <div class="relative min-h-svh flex-col bg-background w-full h-screen flex items-center justify-center px-4">
    <Transition name="bounce">
      <RouterView/>
    </Transition>
  </div>
</template>

<style scoped>
.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
