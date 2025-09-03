export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Mini E-Commerce</h1>
      <p className="text-gray-600 mb-6">Find the best products at amazing prices!</p>
      <a
        href="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Shop Now
      </a>
    </div>
  );
}
