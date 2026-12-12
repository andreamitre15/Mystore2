import Counter from "./Counter";

const ProductCard = ({product}) => {
    
  return (
    <article className="p-4 border rounded shadow hover:shadow-lg transition-shadow duration-300">
        <img src={product.thumbnail} alt={product.title}className="w-full h-48 object-cover"/>
        <div className="p-4 space-y-2">
            <span  className="text-xs uppercase tracking-wide text-pink-500 font-semibold">
          {product.category}</span>
            <h2 className="text-lg font-bold text-gray-800">{product.title}</h2>
            <p className="text-gray-600 font-medium">${product.price}</p>
            
            <Counter />
        </div>
    </article>
  )
}

export default ProductCard;
