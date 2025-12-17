import { Link } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { productsQueryOptions } from '@/routes/products'

function Products() {
   const { data: products } = useSuspenseQuery(productsQueryOptions)
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <li key={p.id} className="border p-4 rounded shadow">
            <Link key={p.id}
            to="/products/$productId"
            params={{ productId: p.id.toString() }}>
            <img src={p.thumbnail} alt="" />
            <div className="font-bold">{p.title}</div>
            <div className="text-green-600">${p.price}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Products