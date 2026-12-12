import { Link } from "react-router-dom";
import CartItem from "./CartItem.jsx";
import { useCart } from "../context/CartContext.js";

const Cart = () => {
  const { cart, totalPrice, clearCart } = useCart();

  if (!cart.length) {
    return <p>Tu carrito está vacío. <Link to="/" className="link">Ver productos</Link></p>;
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Carrito</h1>
      {cart.map((item) => <CartItem key={item.id} item={item} />)}
      <p className="text-2xl font-bold text-right">Total: ${totalPrice}</p>
      <div className="flex justify-end gap-3">
        <button className="btn" onClick={clearCart}>Vaciar carrito</button>
        <Link to="/checkout" className="btn bg-pink-500 text-white">Finalizar compra</Link>
      </div>
    </section>
  );
};

export default Cart;
