import { useCart } from "../context/CartContext.js";

const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  return (
    <article className="bg-white p-3 rounded-md shadow flex flex-wrap items-center gap-4">
      <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-contain" />
      <h2 className="flex-1 font-semibold">{item.title}</h2>
      <p>{item.quantity} × ${item.price}</p>
      <p className="font-bold">Subtotal: ${(item.quantity * item.price).toFixed(2)}</p>
      <button className="btn btn-sm" onClick={() => removeItem(item.id)}>Quitar</button>
    </article>
  );
};

export default CartItem;
