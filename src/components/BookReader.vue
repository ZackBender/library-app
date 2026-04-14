<template>
  <div class="reader">
    <div class="reader-header">
      <strong>{{ book.title }}</strong>
      <div style="display:flex;align-items:center;gap:10px">
        <span class="free-left" v-if="book.isPaid">
          Осталось бесплатных: {{ freeLeft }}
        </span>
        <span class="page-counter">Стр. {{ currentPage }} / {{ pages.length }}</span>
      </div>
    </div>

    <div class="reader-content" :class="{ blurred: isBlurred }">
      {{ currentPageText }}
    </div>

    <div class="buy-overlay" v-if="showBuyForm">
      <h3>Бесплатные страницы закончились</h3>
      <p>Оставьте контакты — мы свяжемся с вами для оформления доступа</p>
      <div class="buy-form" v-if="!buySuccess">
        <input v-model="buyForm.name" placeholder="Ваше имя" />
        <input v-model="buyForm.email" placeholder="Email" type="email" />
        <input v-model="buyForm.phone" placeholder="Телефон (необязательно)" />
        <div v-if="buyError" class="buy-error">{{ buyError }}</div>
        <button class="btn btn-primary" :disabled="buyLoading" @click="submitBuy">
          {{ buyLoading ? 'Отправляем...' : 'Оставить заявку' }}
        </button>
      </div>
      <div class="buy-success" v-else>
        ✅ Заявка отправлена! Мы свяжемся с вами в ближайшее время.
      </div>
    </div>

    <div class="reader-nav">
      <button class="btn" @click="prevPage" :disabled="currentPage <= 1">← Назад</button>
      <button class="btn btn-primary" @click="nextPage" :disabled="!canGoNext">Вперёд →</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Book } from '@/types/book'
import { submitPurchase } from '@/services/bookService'

const FREE_LIMIT = 20

const props = defineProps<{ book: Book }>()

const pages = computed(() => props.book.pages || [])
const currentPage = ref(1)
const readPages = ref(new Set<number>())
const buyForm = ref({ name: '', email: '', phone: '' })
const buySuccess = ref(false)
const buyLoading = ref(false)
const buyError = ref('')

const currentPageText = computed(() => pages.value[currentPage.value - 1] || '')

const freeLeft = computed(() => Math.max(0, FREE_LIMIT - readPages.value.size))

const isBlurred = computed(() =>
  props.book.isPaid &&
  readPages.value.size >= FREE_LIMIT &&
  !readPages.value.has(currentPage.value)
)

const showBuyForm = computed(() =>
  props.book.isPaid && freeLeft.value === 0
)

const canGoNext = computed(() => {
  if (currentPage.value >= pages.value.length) return false
  if (!props.book.isPaid) return true
  return readPages.value.size < FREE_LIMIT || readPages.value.has(currentPage.value)
})

function nextPage() {
  if (!canGoNext.value) return
  readPages.value.add(currentPage.value)
  currentPage.value++
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}

async function submitBuy() {
  buyError.value = ''
  if (!buyForm.value.name || !buyForm.value.email) {
    buyError.value = 'Пожалуйста, заполните имя и email'
    return
  }
  buyLoading.value = true
  try {
    await submitPurchase({
      bookId: props.book.id,
      bookTitle: props.book.title,
      name: buyForm.value.name,
      email: buyForm.value.email,
      phone: buyForm.value.phone || undefined,
    })
    buySuccess.value = true
  } catch {
    buyError.value = 'Не удалось отправить заявку. Попробуйте ещё раз.'
  } finally {
    buyLoading.value = false
  }
}
</script>

<style scoped>
.reader {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e8e8e8;
  overflow: hidden;
}

.reader-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e8e8e8;
  font-size: 14px;
  flex-wrap: wrap;
  gap: 8px;
}

.page-counter { color: #888; font-size: 13px; }
.free-left {
  font-size: 12px;
  background: #fff3e0;
  color: #e65100;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 500;
}

.reader-content {
  padding: 2rem;
  min-height: 200px;
  font-size: 15px;
  line-height: 1.9;
  color: #222;
  white-space: pre-wrap;
}
.reader-content.blurred {
  filter: blur(5px);
  pointer-events: none;
  user-select: none;
}

.buy-overlay {
  padding: 2rem;
  background: #fafafa;
  border-top: 1px solid #e8e8e8;
  text-align: center;
}
.buy-overlay h3 { font-size: 18px; font-weight: 600; margin-bottom: 6px; }
.buy-overlay p { font-size: 14px; color: #666; margin-bottom: 1.5rem; }

.buy-form { max-width: 360px; margin: 0 auto; text-align: left; }
.buy-form input {
  width: 100%;
  height: 40px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  margin-bottom: 10px;
  outline: none;
  box-sizing: border-box;
}
.buy-form input:focus { border-color: #555; }

.buy-error {
  color: #c62828;
  font-size: 13px;
  margin-bottom: 10px;
}

.buy-success {
  background: #e6f4ea;
  color: #2e7d32;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
}

.reader-nav {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid #e8e8e8;
}

.btn {
  height: 36px;
  padding: 0 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
}
.btn:hover:not(:disabled) { background: #f5f5f5; }
.btn:disabled { opacity: 0.35; cursor: not-allowed; }
.btn-primary { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }
.btn-primary:hover:not(:disabled) { background: #333; }
</style>
