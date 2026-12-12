import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.js";

const CartWidget = () => {
  const { totalUnits } = useCart();

  return (
    <Link to="/cart" aria-label="Ver carrito" className="bg-white text-pink-500 px-3 py-1 rounded-full font-semibold">
      🛒 {totalUnits}
    </Link>
  );
};

export default CartWidget;
