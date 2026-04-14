<template>
  <RouterView />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useBookStore } from '@/stores/bookStore'

const store = useBookStore()
onMounted(() => store.loadBooks())
</script>
