import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/CheckoutPage";   
import Cart from "./pages/CartPage";           
import Shop from "./pages/shop";

function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="flex gap-4 p-4 bg-gray-800 text-white">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/shop">Shop</Link> {/* 👈 new link */}
        <Link to="/cart">Cart</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/shop" element={<Shop />} /> {/* 👈 new route */}
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App;
