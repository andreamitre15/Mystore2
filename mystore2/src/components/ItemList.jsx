import Item from "./Item.jsx";

const ItemList = ({ items }) => (
  <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {items.map((item) => (
      <Item key={item.id} item={item} />
    ))}
  </section>
);

export default ItemList;
