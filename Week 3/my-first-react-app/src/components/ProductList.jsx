function ProductList() {
  const products = [
    {
      id: 1,
      nameProduct: "Oatside Matcha Latte",
      price: 3.9,
      image:
        "https://medias.watsons.com.my/publishing/WTCMY-1034408-front-prodcat.jpg?version=1780941618",
      isOnSale: false,
    },
    {
      id: 2,
      nameProduct: "Oatside Cafe Latte",
      price: 3.5,
      image:
        "https://oatside.com/wp-content/uploads/2025/11/OAT_Latte_Pocket240ml_Gallery_FRONT-1.jpg",
      isOnSale: true,
    },
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.nameProduct} />
          <h3>{product.nameProduct}</h3>
          <p>${product.price.toFixed(2)}</p>
          {product.isOnSale && <span className="sale-badge">On Sale!</span>}
        </div>
      ))}
    </div>
  );
}
export default ProductList;
