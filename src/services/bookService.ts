import type { Book, PurchaseRequest } from '@/types/book'

const API = 'http://localhost:3000'

export async function fetchBooks(): Promise<Book[]> {
  const res = await fetch(`${API}/books`)
  if (!res.ok) throw new Error('Не удалось загрузить книги')
  return res.json()
}

export async function submitPurchase(request: PurchaseRequest): Promise<void> {
  const res = await fetch(`${API}/purchases`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!res.ok) throw new Error('Не удалось отправить заявку')
}
