import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import About from './components/About';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <ToastProvider>
          <Navbar />
          <Hero />
          <Features />
          <Products />
          <About />
          <Footer />
          <CartSidebar />
        </ToastProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
