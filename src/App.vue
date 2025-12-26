<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './layouts/AppHeader.vue'
import AppFooter from './layouts/AppFooter.vue'
</script>

<template>
  <AppHeader />

  <main class="content-container">
    <RouterView /> 
  </main>

  <AppFooter />
</template>
