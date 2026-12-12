import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import Cart from "./components/Cart.jsx";
import CheckoutForm from "./components/CheckoutForm.jsx";

const App = () => (
  <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800">
    <NavBar />
    <main className="flex-1 w-full max-w-6xl mx-auto p-6">
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutForm />} />
        <Route path="*" element={<p>Página no encontrada.</p>} />
      </Routes>
    </main>
    <footer className="bg-pink-600 text-white py-4 text-center">ABRIL Store</footer>
  </div>
);

export default App;
