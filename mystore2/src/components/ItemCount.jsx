import { useState } from "react";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <button className="btn" onClick={() => setCount(count - 1)} disabled={count <= 1}>-</button>
        <span>{count}</span>
        <button className="btn" onClick={() => setCount(count + 1)} disabled={count >= stock}>+</button>
        <span className="text-sm text-gray-500">{stock} disponibles</span>
      </div>
      <button className="btn bg-pink-500 text-white" onClick={() => onAdd(count)}>Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;
