const ProductCatalogFilter = ({ category, setCategory }) => {
  return (
    <div className="product-catalog-filter__container">
      <div className="filter-label">Filter by category:</div>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="product-catalog-filter__select"
      >
        <option value="">All Categories</option>
        <option value="shirts">Shirts</option>
        <option value="pants">Pants</option>
        <option value="hats">Hats</option>
        <option value="shoes">Shoes</option>
      </select>
      <style>{`
        .product-catalog-filter__container {
          display: flex;
          flex-direction: row;
          text-wrap: nowrap;
        }
        .filter-label {
          color: black;
          margin: 0 5px 0 0;
        }
        .product-catalog-filter__select {
          background: white;
          color: black;
          margin: 0 0 15px 0;
          padding: 5px 5px;
          width: 100%;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default ProductCatalogFilter;
