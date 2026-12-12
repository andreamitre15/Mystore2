import { Link, NavLink, useNavigate } from "react-router-dom";
import CartWidget from "./CartWidget.jsx";
import { getProducts } from "../firebase/db.js";
import { useAsync } from "../hooks/useAsync.js";

const NavBar = () => {
  const { data = [] } = useAsync(getProducts);
  const categories = [...new Set(data.map((p) => p.category))];
  const navigate = useNavigate();

  const handleSearch = (e) => navigate(`/?q=${encodeURIComponent(e.target.value)}`);

  return (
    <header className="bg-pink-500 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4 justify-between items-center">
        <Link to="/" className="text-xl font-bold">ABRIL Store</Link>
        <input type="search" placeholder="Buscar..." onChange={handleSearch}
          className="px-4 py-2 rounded-md bg-white text-gray-800" />
        <CartWidget />
      </div>
      <nav className="max-w-6xl mx-auto px-4 pb-2 flex gap-4 overflow-x-auto capitalize">
        <NavLink to="/" end>Todos</NavLink>
        {categories.map((c) => (
          <NavLink key={c} to={`/category/${c}`} className={({ isActive }) => (isActive ? "font-bold underline" : "")}>
            {c}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default NavBar;
