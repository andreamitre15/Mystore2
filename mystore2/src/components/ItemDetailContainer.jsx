import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail.jsx";
import Loader from "./Loader.jsx";
import { getProduct } from "../firebase/db.js";
import { useAsync } from "../hooks/useAsync.js";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const { data, loading, error } = useAsync(getProduct, itemId);

  if (loading) return <Loader />;
  if (error || !data) return <p>No encontramos ese producto.</p>;

  return <ItemDetail key={data.id} item={data} />;
};

export default ItemDetailContainer;
