import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ProductGrid from "./components/ProductGrid";
import PromoBanner from "./components/PromoBanner";
import Benefits from "./components/Benefits";
import Footer from "./components/Footer";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Hero />
      <Categories />
      <ProductGrid />
      <PromoBanner />
      <Benefits />
      <Footer />
    </CartProvider>
  );
}

export default App;
