<template>
  <div class="page">
    <header class="header">
      <div class="logo">📚 Библиотека</div>
      <input
        v-model="store.searchQuery"
        class="search"
        placeholder="Поиск по названию или автору..."
      />
      <div class="filters">
        <select v-model="store.filterSubject">
          <option value="">Все категории</option>
          <option value="fiction">Художественная</option>
          <option value="russian literature">Русская литература</option>
          <option value="philosophy">Философия</option>
          <option value="history">История</option>
          <option value="poetry">Поэзия</option>
          <option value="satire">Сатира</option>
        </select>
        <select v-model="store.filterAccess">
          <option value="">Любой доступ</option>
          <option value="free">Бесплатные</option>
          <option value="paid">Платные</option>
        </select>
      </div>
    </header>

    <main class="main">
      <div v-if="store.loading" class="status">
        <div class="spinner"></div>
        <span>Загружаем книги...</span>
      </div>

      <div v-else-if="store.error" class="status status-error">
        <span>⚠️ {{ store.error }}</span>
        <button class="retry-btn" @click="store.loadBooks()">Попробовать снова</button>
      </div>

      <template v-else>
        <div v-if="store.filteredBooks.length === 0" class="empty">
          <span>📭</span>
          <span>Книги не найдены</span>
        </div>

        <div v-else class="grid">
          <BookCard
            v-for="book in store.filteredBooks"
            :key="book.id"
            :book="book"
            @click="openBook(book)"
          />
        </div>
      </template>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'
import BookCard from '@/components/BookCard.vue'
import type { Book } from '@/types/book'

const store = useBookStore()
const router = useRouter()

function openBook(book: Book) {
  router.push(`/book/${book.id}`)
}
</script>

<style scoped>
.page { min-height: 100vh; background: #f5f5f0; }

.header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  height: 56px;
  gap: 1rem;
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo { font-size: 18px; font-weight: 600; flex-shrink: 0; }
.search {
  flex: 1;
  max-width: 400px;
  height: 36px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  outline: none;
}
.search:focus { border-color: #555; }
.filters { display: flex; gap: 8px; margin-left: auto; }
.filters select {
  height: 34px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 10px;
  font-size: 13px;
  background: #fff;
  cursor: pointer;
  outline: none;
}

.main { padding: 2rem; max-width: 1200px; margin: 0 auto; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.25rem;
}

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

.retry-btn {
  margin-top: 4px;
  padding: 8px 20px;
  border: 1px solid #c62828;
  border-radius: 8px;
  background: #fff;
  color: #c62828;
  font-size: 14px;
  cursor: pointer;
}
.retry-btn:hover { background: #ffebee; }

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5rem;
  color: #999;
  gap: 12px;
  font-size: 18px;
}
.empty span:first-child { font-size: 40px; }
</style>
