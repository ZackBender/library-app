export interface Book {
  id: string
  title: string
  author_name?: string[]
  cover_i?: number
  first_publish_year?: number
  subject?: string[]
  isPaid: boolean
  annotation?: string
  pages?: string[]
}

export interface PurchaseRequest {
  bookId: string
  bookTitle: string
  name: string
  email: string
  phone?: string
}
