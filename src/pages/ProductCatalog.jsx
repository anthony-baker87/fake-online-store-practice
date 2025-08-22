import { useState, useEffect } from "react";
import ProductCatalogSearch from "../components/Search/ProductCatalogSearch";
import ProductCard from "../components/ProductCard/ProductCard";
import ProductCatalogFilter from "../components/Filter/ProductCatalogFilter";
import Pagination from "../components/Pagination/Pagination";
import mockProducts from "../components/MockData/MockCatalogData";

const PRODUCTS_PER_PAGE = 10;

const ProductCatalog = ({ onAddToCart }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(""); // NEW
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const filtered = mockProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = category ? product.category === category : true;
      return matchesSearch && matchesCategory;
    });

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [search, category]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="catalog-container">
      <h1>Product Catalog</h1>
      <ProductCatalogFilter category={category} setCategory={setCategory} />
      <ProductCatalogSearch search={search} setSearch={setSearch} />
      <ProductCard products={currentProducts} onAddToCart={onAddToCart} />
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      )}
      <style>{`
      .catalog-container {
        max-width: 1200px;
        margin: 0 auto 40px auto;
        padding: 0 1rem;
      }

      `}</style>
    </div>
  );
};

export default ProductCatalog;
