import { Link } from "react-router-dom";

const Item = ({ item }) => (
  <article className="bg-white p-4 rounded-md shadow space-y-2">
    <img src={item.thumbnail} alt={item.title} className="w-full h-48 object-contain" />
    <h2 className="text-lg font-bold">{item.title}</h2>
    <p>${item.price}</p>
    <Link to={`/item/${item.id}`} className="btn w-full bg-pink-500 text-white">Ver detalle</Link>
  </article>
);

export default Item;
