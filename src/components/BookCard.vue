<template>
  <div class="book-card" @click="$emit('click')">
    <img
      v-if="book.cover_i"
      :src="`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`"
      class="book-cover"
      :alt="book.title"
    />
    <div v-else class="book-cover-placeholder">📖</div>

    <div class="book-info">
      <div class="book-title">{{ book.title }}</div>
      <div class="book-author">{{ book.author_name?.[0] }}</div>
      <span class="badge" :class="book.isPaid ? 'badge-paid' : 'badge-free'">
        {{ book.isPaid ? 'Платная' : 'Бесплатно' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Book } from '@/types/book'

defineProps<{ book: Book }>()
defineEmits(['click'])
</script>

<style scoped>
.book-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.book-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.10);
}
.book-cover {
  width: 100%;
  aspect-ratio: 2/3;
  object-fit: cover;
  display: block;
}
.book-cover-placeholder {
  width: 100%;
  aspect-ratio: 2/3;
  background: linear-gradient(135deg, #e8e4f0, #d4cfe8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
}
.book-info { padding: 12px; }
.book-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.book-author { font-size: 12px; color: #777; margin-top: 4px; }
.badge {
  display: inline-block;
  margin-top: 8px;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 20px;
  font-weight: 500;
}
.badge-free { background: #e6f4ea; color: #2e7d32; }
.badge-paid { background: #fff3e0; color: #e65100; }
</style>