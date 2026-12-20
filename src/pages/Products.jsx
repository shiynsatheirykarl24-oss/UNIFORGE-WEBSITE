import "../styles/Products.css";

const products = [
  { id: 1, name: "Bshelf", image: "" },
  { id: 2, name: "BOLO", image: "" },
  { id: 3, name: "", image: "" },
  { id: 4, name: "", image: "" },
];

function Products() {
  return (
    <main className="prod__page">
      <h1 className="prod__title">OUR PRODUCTS</h1>
      <p className="prod__subtitle">Digital products. Real World Impact.</p>
      <p className="prod__text">
        We build innovative digital products to simplify everyday activities,
        solve problems and create better experiences.
      </p>

      <div className="prod__grid">
        {products.map((product) => (
          <div className="prod__card" key={product.id}>
            <div className="prod__image">
              {product.image && (
                <img
                  className="prod__photo"
                  src={product.image}
                  alt={product.name}
                />
              )}
            </div>
            <div className="prod__info">
              <h2 className="prod__name">{product.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );

}

export default Products;
