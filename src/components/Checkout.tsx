import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "T-Shirt", price: 499, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Shoes", price: 1299, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Watch", price: 1999, image: "https://via.placeholder.com/150" },
];

export default function CheckoutPage() {
  const { addToCart } = useCart();

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border rounded-lg shadow-md p-4 flex flex-col items-center">
            <img src={p.image} alt={p.name} className="w-32 h-32 object-cover mb-4" />
            <h3 className="text-lg font-medium">{p.name}</h3>
            <p className="text-gray-700 mb-2">₹{p.price}</p>
            <button
              onClick={() => addToCart(p)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
