
export default function Products() {
  const items = [
    { id: 1, name: "Shirt", price: "$20", image: "https://via.placeholder.com/150" },
    { id: 2, name: "Watch", price: "$50", image: "https://via.placeholder.com/150" },
    { id: 3, name: "Shoes", price: "$80", image: "https://via.placeholder.com/150" },
    { id: 4, name: "Bag", price: "$35", image: "https://via.placeholder.com/150" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">🛍 Products</h1>
      <p className="mb-6 text-gray-600">Browse through our collection.</p>

      <div className="shop-section">
        {items.map((item) => (
          <div key={item.id} className="shop-card">
            <img src={item.image} alt={item.name} />
            <div className="shop-card-content">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-gray-500">{item.price}</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
