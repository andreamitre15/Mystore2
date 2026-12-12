import ProductList from "./ProductList";
import { useState, useEffect } from "react";


const ProductListContainer = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
      fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(data => setItems(data.products));
  }, [])



  return (
    <ProductList products={items} />
  )
}

export default ProductListContainer;
