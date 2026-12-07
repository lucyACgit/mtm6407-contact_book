<script>
import { store } from './store.js';

export default {
  data() {
    return { store };
  },
};
</script>

<template>
  <main class="app">
    <p v-if="store.status" class="status" role="status">{{ store.status }}</p>
    <RouterView :key="$route.fullPath" />
  </main>
</template>
