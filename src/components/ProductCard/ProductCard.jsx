import "../../App.css";

const ProductCard = ({ products = [], onAddToCart }) => {
  return (
    <>
      <div
        style={{
          color: "black",
          fontSize: "24px",
          textAlign: "center",
          width: "100%",
          marginBottom: "20px",
        }}
      >
        {products.length} search result(s).
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product?.id}>
            <h2>{product?.name}</h2>
            <p>{product?.price}</p>
            <img
              src={product?.image}
              alt={product?.name || "Product image"}
              style={{
                width: "100%",
                borderRadius: "8px",
                objectFit: "cover",
                border: "2px solid black",
                marginTop: "10px",
                minHeight: "190px",
              }}
            />
            <div className="button-container">
              <button
                className="add-to-cart__button"
                onClick={() => onAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        h2 {
          text-wrap: nowrap;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
          justify-content: center;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (max-width: 1200px) {
          .product-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 768px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .product-grid {
            grid-template-columns: 1fr;
          }
        }
        .button-container {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .add-to-cart__button {
          width: 100%;
          margin-top: 15px;
        }
      `}</style>
    </>
  );
};

export default ProductCard;
