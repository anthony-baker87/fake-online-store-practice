import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation/Navigation";
import Home from "./pages/Home";
import ProductCatalog from "./pages/ProductCatalog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCartItems((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <BrowserRouter>
      <Navigation
        cartCount={cartItems.length}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/product-catalog"
          element={<ProductCatalog onAddToCart={handleAddToCart} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Checkout clearCart={handleClearCart}/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
