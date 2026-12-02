import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import Footer, { Subscribe } from './components/Footer.jsx';

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (product, size) => setCart((c) => [...c, { id: product.id, size }]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cartCount={cart.length} />
      <main className="flex-1">
        <Hero />
        <Products onAdd={addToCart} />
        <Subscribe />
      </main>
      <Footer />
    </div>
  );
}
