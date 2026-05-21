<script setup>
import { RouterView } from 'vue-router'
import NavBar from './Components/NavBar.vue'
</script>

<template>
  <div id="app">
    <NavBar />
    <RouterView />
  </div>
</template>
