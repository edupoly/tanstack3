import Products from '@/components/Products'
import { createFileRoute } from '@tanstack/react-router'
import { queryOptions } from '@tanstack/react-query'
// 1. Define Query Options
export const productsQueryOptions = queryOptions({
  queryKey: ['products'],
  queryFn: async () => {
    const res = await fetch('https://dummyjson.com/products')
    const data = await res.json()
    return data.products as Array<{ id: number; title: string; price: number,thumbnail:string }>
  },
})

// 2. Define Route with Loader
export const Route = createFileRoute('/products/')({
  // The Loader ensures data is fetched before the page loads
  loader: ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(productsQueryOptions)
  },
  component: Products,
})

