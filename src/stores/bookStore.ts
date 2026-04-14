import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Book } from '@/types/book'
import { fetchBooks } from '@/services/bookService'

export const useBookStore = defineStore('books', () => {
  const books = ref<Book[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const filterSubject = ref('')
  const filterAccess = ref('')

  const filteredBooks = computed(() => {
    let result = books.value

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author_name?.some(a => a.toLowerCase().includes(q))
      )
    }

    if (filterSubject.value) {
      result = result.filter(b => b.subject?.includes(filterSubject.value))
    }

    if (filterAccess.value === 'free') result = result.filter(b => !b.isPaid)
    if (filterAccess.value === 'paid') result = result.filter(b => b.isPaid)

    return result
  })

  async function loadBooks() {
    if (books.value.length > 0) return
    loading.value = true
    error.value = null
    try {
      books.value = await fetchBooks()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Неизвестная ошибка'
    } finally {
      loading.value = false
    }
  }

  return {
    books,
    loading,
    error,
    searchQuery,
    filterSubject,
    filterAccess,
    filteredBooks,
    loadBooks,
  }
})
