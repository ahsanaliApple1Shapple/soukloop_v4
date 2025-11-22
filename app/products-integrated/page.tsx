import { fetchProducts } from '@/lib/api/products'

export const revalidate = 60 // ISR for this route

export default async function ProductsIntegratedPage() {
  const response = await fetchProducts({ page: 1, pageSize: 8 })

  return (
    <main className="mx-auto w-full max-w-6xl p-6">
      <h1 className="text-2xl font-semibold mb-4">Integrated Products (ISR)</h1>
      {response.error ? (
        <div className="text-red-600">
          <p>Error: {response.error.message}</p>
          <p>Code: {response.error.code}</p>
        </div>
      ) : !response.data?.items?.length ? (
        <p className="text-muted-foreground">No products found.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {response.data.items.map((p) => (
            <li key={p.id} className="border rounded-md p-4">
              <div className="font-medium mb-1">{p.name}</div>
              <div className="text-sm text-muted-foreground mb-2">${p.price.toFixed(2)}</div>
              {p.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.imageUrl} alt={p.name} className="w-full h-40 object-cover rounded" />
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}


