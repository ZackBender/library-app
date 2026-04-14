<template>
  <div class="grid">
    <BookCard
      v-for="book in similarBooks"
      :key="book.id"
      :book="book"
      @click="router.push(`/book/${book.id}`)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'
import BookCard from '@/components/BookCard.vue'
import type { Book } from '@/types/book'

const props = defineProps<{ book: Book }>()
const router = useRouter()
const store = useBookStore()

const similarBooks = computed(() =>
  store.books
    .filter(b =>
      b.id !== props.book.id &&
      b.subject?.some(s => props.book.subject?.includes(s))
    )
    .slice(0, 4)
)
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}
</style>