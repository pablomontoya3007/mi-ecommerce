function ProductCard({ product }) {
  const discountedPrice = (
    product.price * (1 - product.discountPercentage / 100)
  ).toFixed(2)

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="original-price">Precio original: ${product.price}</p>
      <p className="discounted-price">Precio con descuento: ${discountedPrice}</p>
      <p>Descuento: {product.discountPercentage}%</p>
      <p>⭐ {product.rating}</p>
    </div>
  )
}

export default ProductCard