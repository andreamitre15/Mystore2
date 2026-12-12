import { useState } from "react";
import { CartContext } from "./CartContext.js";

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const quantityOf = (id) => cart.find((i) => i.id === id)?.quantity ?? 0;

  const addItem = ({ id, title, price, stock, thumbnail }, quantity) => {
    const total = Math.min(quantityOf(id) + quantity, stock);
    const item = { id, title, price, stock, thumbnail, quantity: total };
    setCart((prev) =>
      prev.some((i) => i.id === id) ? prev.map((i) => (i.id === id ? item : i)) : [...prev, item],
    );
  };

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const totalUnits = cart.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = Number(cart.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2));

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, quantityOf, totalUnits, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
