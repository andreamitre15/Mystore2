import { useState } from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader.jsx";
import { useCart } from "../context/CartContext.js";
import { createOrder } from "../firebase/db.js";

const fields = [
  { name: "name", label: "Nombre", type: "text" },
  { name: "phone", label: "Teléfono", type: "tel" },
  { name: "email", label: "Email", type: "email" },
];

const CheckoutForm = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [status, setStatus] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const buyer = Object.fromEntries(new FormData(e.target));
    const items = cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity }));
    setStatus({ sending: true });
    try {
      const orderId = await createOrder({ buyer, items, total: totalPrice });
      clearCart();
      setStatus({ orderId });
    } catch {
      setStatus({ error: true });
    }
  };

  if (status.sending) return <Loader />;
  if (status.orderId) return <p className="text-xl">¡Gracias por tu compra! Tu orden es <b>{status.orderId}</b></p>;
  if (!cart.length) return <p>Tu carrito está vacío. <Link to="/" className="link">Ver productos</Link></p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
      <h1 className="text-3xl font-bold">Checkout</h1>
      {fields.map((f) => (
        <label key={f.name} className="block">
          {f.label}
          <input name={f.name} type={f.type} required className="input w-full" />
        </label>
      ))}
      {status.error && <p className="text-red-600">No se pudo generar la orden. Probá de nuevo.</p>}
      <button className="btn w-full bg-pink-500 text-white">Confirmar compra (${totalPrice})</button>
    </form>
  );
};

export default CheckoutForm;
