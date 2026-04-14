<template>
  <div class="page">
    <header class="header">
      <button class="back" @click="router.push('/')">← Назад</button>
    </header>

    <div v-if="store.loading" class="status">
      <div class="spinner"></div>
      <span>Загружаем...</span>
    </div>

    <div v-else-if="store.error" class="status status-error">
      ⚠️ {{ store.error }}
    </div>

    <main class="main" v-else-if="book">
      <div class="detail-layout">
        <div>
          <img
            v-if="book.cover_i"
            :src="`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`"
            class="cover"
            :alt="book.title"
          />
          <div v-else class="cover-placeholder">📖</div>
        </div>

        <div>
          <h1 class="title">{{ book.title }}</h1>
          <div class="author">{{ book.author_name?.[0] }}</div>
          <div class="year" v-if="book.first_publish_year">{{ book.first_publish_year }} г.</div>
          <span class="badge" :class="book.isPaid ? 'badge-paid' : 'badge-free'">
            {{ book.isPaid ? '💳 Платная книга' : '✓ Бесплатный доступ' }}
          </span>

          <div class="annotation" v-if="book.annotation">
            <h3>Аннотация</h3>
            <p>{{ book.annotation }}</p>
          </div>
        </div>
      </div>

      <div class="section-title">Читать книгу</div>
      <BookReader :book="book" />

      <div class="section-title">Похожие книги</div>
      <SimilarBooks :book="book" />
    </main>

    <div v-else class="status">Книга не найдена</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'
import BookReader from '@/components/BookReader.vue'
import SimilarBooks from '@/components/SimilarBooks.vue'

const route = useRoute()
const router = useRouter()
const store = useBookStore()

const book = computed(() =>
  store.books.find(b => b.id === route.params.id)
)
</script>

<style scoped>
.page { min-height: 100vh; background: #f5f5f0; }

.header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 0 2rem;
  height: 56px;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}
.back {
  background: none;
  border: none;
  font-size: 14px;
  color: #555;
  cursor: pointer;
  padding: 6px 0;
}
.back:hover { color: #000; }

.main { padding: 2rem; max-width: 1000px; margin: 0 auto; }

.detail-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 2rem;
  align-items: start;
}
.cover { width: 100%; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.12); }
.cover-placeholder {
  width: 100%;
  aspect-ratio: 2/3;
  border-radius: 10px;
  background: linear-gradient(135deg, #e8e4f0, #d4cfe8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60px;
}

.title { font-size: 22px; font-weight: 600; line-height: 1.3; }
.author { font-size: 15px; color: #666; margin-top: 6px; }
.year { font-size: 13px; color: #999; margin-top: 4px; }
.badge {
  display: inline-block;
  margin-top: 10px;
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
}
.badge-free { background: #e6f4ea; color: #2e7d32; }
.badge-paid { background: #fff3e0; color: #e65100; }

.annotation {
  margin-top: 1.5rem;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  padding: 1.25rem;
}
.annotation h3 { font-size: 14px; font-weight: 600; margin-bottom: 8px; color: #444; }
.annotation p { font-size: 14px; line-height: 1.7; color: #333; }

.section-title { font-size: 16px; font-weight: 600; margin: 2rem 0 1rem; }

.status {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5rem;
  gap: 16px;
  color: #666;
  font-size: 15px;
}
.status-error { color: #c62828; }
.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e0e0e0;
  border-top-color: #555;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
