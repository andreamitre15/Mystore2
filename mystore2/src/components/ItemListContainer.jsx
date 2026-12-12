import { useParams, useSearchParams } from "react-router-dom";
import ItemList from "./ItemList.jsx";
import Loader from "./Loader.jsx";
import { getProducts } from "../firebase/db.js";
import { useAsync } from "../hooks/useAsync.js";

const ItemListContainer = () => {
  const { categoryId = "" } = useParams();
  const [params] = useSearchParams();
  const { data, loading, error } = useAsync(getProducts, categoryId);

  if (loading) return <Loader />;
  if (error) return <p>No pudimos cargar los productos. Probá de nuevo.</p>;

  const search = (params.get("q") ?? "").toLowerCase();
  const items = data.filter((p) => p.title.toLowerCase().includes(search));

  return (
    <>
      <h1 className="text-3xl font-bold mb-6 capitalize">{categoryId || "Catálogo"}</h1>
      {items.length ? <ItemList items={items} /> : <p>No hay productos para mostrar.</p>}
    </>
  );
};

export default ItemListContainer;
