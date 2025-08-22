import { useNavigate } from "react-router-dom";
import { calculateCartTotal } from "../../utils/Utilities";

const Cart = ({ items = [], onClose, onRemoveItem }) => {
  const navigate = useNavigate();

  const total = calculateCartTotal(items);

  const handleCheckout = () => {
    if (onClose) {
      onClose();
    }
    navigate("/checkout", { state: { cartItems: items } });
  };

  return (
    <div className="cart-overlay">
      <div className="cart">
        <button className="close-btn" onClick={onClose}>
          X
        </button>
        <h2>Your Cart</h2>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul>
              {items.map((item, i) => (
                <li key={`${item.id}-${i}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    width={50}
                    height={50}
                    style={{ borderRadius: "4px", marginRight: "10px" }}
                  />
                  <span>{item.name}</span> — <strong>{item.price}</strong>
                  <button
                    className="remove-btn"
                    onClick={() => onRemoveItem(i)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="checkout-container">
              <div className="total-price">
                Total: <strong>${total.toFixed(2)}</strong>
              </div>
              <button
                type="button"
                className="checkout-button"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
      <style>{`
        .cart-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          color: black;
        }
        .cart {
          background: white;
          padding: 1rem 2rem;
          border-radius: 8px;
          max-width: 400px;
          width: 100%;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
          position: relative;
          max-height: 80vh;
          overflow-y: auto;
        }
        .close-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          background: transparent;
          border: none;
          font-size: 18px;
          cursor: pointer;
          color: red;
          border: 2px solid red;
          border-radius: 8px;
          padding: 2px 6px;
        }
        ul {
          list-style: none;
          padding: 0;
          margin-top: 1rem;
        }
        li {
          display: flex;
          align-items: center;
          margin-bottom: 0.8rem;
          gap: 10px;
        }
        .remove-btn {
          margin-left: auto;
          background: #ff4d4d;
          border: none;
          color: white;
          border-radius: 4px;
          padding: 4px 8px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.2s ease;
        }
        .remove-btn:hover {
          background: #cc0000;
        }
        .checkout-container {
          display: flex;
          justify-content: flex-end;
          margin-top: 1rem;
          flex-wrap: wrap;
          gap: 10px;
        }
        .total-price {
          font-size: 18px;
          font-weight: bold;
          display: flex;
          align-items: center;
        }
        .checkout-button {
          background: blue;
          font-weight: bold;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          flex-shrink: 0;
        }
        .checkout-button:hover {
          background: darkblue;
        }

        @media (max-width: 480px) {
          .cart {
            max-width: 95vw;
            max-height: 90vh;
            padding: 1rem;
            border-radius: 0;
            box-shadow: none;
            width: 100%;
            margin: 0 10px;
          }
          .close-btn {
            font-size: 22px;
            padding: 6px 10px;
            top: 12px;
            right: 12px;
            border-radius: 12px;
          }
          ul li {
            flex-direction: row;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
          }
          ul li img {
            margin-right: 10px;
            margin-bottom: 0;
          }
          .remove-btn {
            margin-left: auto;
            font-size: 16px;
            padding: 6px 10px;
          }
          .checkout-container {
            flex-direction: column;
            align-items: stretch;
          }
          .total-price {
            font-size: 20px;
            margin-bottom: 12px;
          }
          .checkout-button {
            width: 100%;
            padding: 12px 0;
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
