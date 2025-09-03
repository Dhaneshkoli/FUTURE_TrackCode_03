// src/pages/Shop.tsx
export default function Shop() {
  const shopItems = [
    { id: 1, name: "Casual Shirt", price: "$25", image: "https://via.placeholder.com/200x200?text=Shirt" },
    { id: 2, name: "Luxury Watch", price: "$150", image: "https://via.placeholder.com/200x200?text=Watch" },
    { id: 3, name: "Running Shoes", price: "$90", image: "https://via.placeholder.com/200x200?text=Shoes" },
    { id: 4, name: "Travel Backpack", price: "$60", image: "https://via.placeholder.com/200x200?text=Bag" },
    { id: 5, name: "Sunglasses", price: "$30", image: "https://via.placeholder.com/200x200?text=Glasses" },
    { id: 6, name: "Headphones", price: "$75", image: "https://via.placeholder.com/200x200?text=Headphones" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">🛒 Shop</h1>
      <p className="mb-6 text-gray-600">Discover our latest collection.</p>

      <div className="shop-section">
        {shopItems.map((item) => (
          <div key={item.id} className="shop-card">
            <img src={item.image} alt={item.name} />
            <div className="shop-card-content">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-gray-500">{item.price}</p>
              <button className="mt-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
