import { Link } from "react-router-dom";

const Menu = ({
  isMenuOpen,
  setIsMenuOpen,
  isCheckoutPage = false,
  toggleCart,
  cartCount,
}) => {
  return (
    <ul className={`nav-list ${isMenuOpen ? "open" : ""}`}>
      <li className="nav-item">
        <Link to="/" onClick={() => setIsMenuOpen(false)}>
          Home
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/product-catalog" onClick={() => setIsMenuOpen(false)}>
          Product Catalog
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
          Contact
        </Link>
      </li>
      <li className="nav-item">
        <Link to="/about" onClick={() => setIsMenuOpen(false)}>
          About
        </Link>
      </li>
      {!isCheckoutPage && (
        <li className="nav-item cart desktop-cart">
          <button
            aria-label="View Cart"
            className="cart-button"
            onClick={toggleCart}
            type="button"
          >
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </li>
      )}
      <style>{`
         #nav-container {
          background-color: #333;
          padding: 10px 20px;
        }
        .company-title {
          margin-right: 10px;
          font-weight: bold;
          font-size: 24px;
          color: white;
        }
        nav {
          width: 100%;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .logo {
          display: flex;
          align-items: center;
        }
    
          .nav-list {
          list-style: none;
          display: flex;
          justify-content: flex-end;
          margin: 0;
          padding: 0;
          align-items: center;
        }
        .nav-item {
          margin-left: 20px;
          position: relative;
        }
        .nav-item:first-child {
          margin-left: 0;
        }
        .nav-item a {
          color: white;
          text-decoration: none;
          font-weight: bold;
          font-family: Arial, sans-serif;
          transition: color 0.3s ease;
          position: relative;
          display: flex;
          align-items: center;
          font-size: 18px;
        }
        .nav-item a:hover {
          color: #ffcc00;
        }
        .cart-count {
          background-color: #ffcc00;
          color: #333;
          font-weight: bold;
          font-size: 12px;
          border-radius: 50%;
          padding: 2px 6px;
          position: absolute;
          top: -6px;
          right: -10px;
          pointer-events: none;
          position: absolute;
        }
        .cart-button {
          color: white;
          font-weight: bold;
          font-family: Arial, sans-serif;
          transition: color 0.3s ease;
          position: relative;
          display: flex;
          align-items: center;
          font-size: 18px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        .cart-button:hover {
          color: #ffcc00;
        }
        .total-price {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0 15px 0 0;
        }
          .mobile-controls {
            display: none;
          }
          .nav-list {
            display: flex !important;
          }

      `}</style>
    </ul>
  );
};

export default Menu;
