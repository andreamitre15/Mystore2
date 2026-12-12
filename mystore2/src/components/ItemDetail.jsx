import { useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount.jsx";
import { useCart } from "../context/CartContext.js";

const ItemDetail = ({ item }) => {
  const [added, setAdded] = useState(false);
  const { addItem, quantityOf } = useCart();
  const available = item.stock - quantityOf(item.id);

  const handleAdd = (quantity) => {
    addItem(item, quantity);
    setAdded(true);
  };

  return (
    <article className="bg-white p-6 rounded-md shadow grid md:grid-cols-2 gap-6">
      <img src={item.thumbnail} alt={item.title} className="w-full h-72 object-contain" />
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p>{item.description}</p>
        <p className="text-2xl text-pink-600">${item.price}</p>
        {added ? (
          <Link to="/cart" className="btn bg-pink-500 text-white">Ir al carrito</Link>
        ) : available > 0 ? (
          <ItemCount stock={available} onAdd={handleAdd} />
        ) : (
          <p className="font-semibold">{item.stock > 0 ? "Ya tenés todo el stock en el carrito" : "Producto sin stock"}</p>
        )}
      </div>
    </article>
  );
};

export default ItemDetail;
