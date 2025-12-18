export interface Product {
  id: string
  name: string
  price: number
  categoryId: string
  description?: string
  active?: boolean
  image?: string
  stock?: number
}
