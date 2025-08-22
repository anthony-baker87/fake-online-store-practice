const ProductCatalogSearch = ({ search, setSearch }) => {
  return (
    <div>
      <input
        type="text"
        name="Search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default ProductCatalogSearch;
