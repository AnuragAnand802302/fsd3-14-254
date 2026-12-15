import { useEffect, useState } from "react"

const Products = () => {
    const [products, setProducts] = useState([]);
    const loadProducts = async()=>{
        try {
            const res = await fetch("https://dummyjson.com/products");
            const data = await res.json();
            setProducts(data.products);
            console.log(data);
        } catch (error) {
            console.log("Error: ",error);
        }
    }
    useEffect(()=>{
        loadProducts();
    },[])
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Products
          </h1>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
            Total {products.length} Products Found
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Product Image */}
              <div className="aspect-square w-full overflow-hidden bg-gray-100 p-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>

                {/* Rating & Price Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">
                    ★ {item.rating}
                  </span>
                  <span className="text-lg font-bold text-gray-900">
                    ${item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products