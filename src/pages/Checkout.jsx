import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  calculateCartTotal,
  validateExpDate,
  formatExpDate,
} from "../utils/Utilities";

const Checkout = ({ clearCart }) => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cartItems = state?.cartItems || [];
  const [total, setTotal] = useState(calculateCartTotal(cartItems));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Shipping & Payment Data:", data);
    console.log("Cart Items:", cartItems);
    alert("Order placed! (This is just a demo.)");
    navigate("/"); // redirect after "purchase"
    clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <div className="empty-checkout">
        <p>Your cart is empty. Checkout our catalog.</p>{" "}
        <Link to="/product-catalog" className="catalog-button">
          Search Our Catalog
        </Link>
        <style>{`
            .empty-checkout {
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                margin: 0 0 40px 0;
            }
            p {
                color: black;
            }      
            .catalog-button {
                display: inline-block;
                margin-top: 1rem;
                padding: 0.75rem 1.5rem;
                background-color: #0070f3;
                color: white;
                text-decoration: none;
                font-weight: bold;
                border-radius: 6px;
                cursor: pointer;
            }
        `}</style>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <h2>Order Summary</h2>
      <ul>
        {cartItems.map((item, i) => (
          <li key={`${item.id}-${i}`}>
            {item.name} — {item.price}
          </li>
        ))}
        <div>A total of: ${total}</div>
      </ul>

      <h2>Shipping Details</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Full Name:
          <input
            {...register("fullName", {
              required: "Full name is required.",
              pattern: {
                value: /^[a-zA-Z\s'-]{2,}$/,
                message: "Name can only contain letters, spaces, or hyphens",
              },
            })}
            placeholder="Jane Doe"
          />
          {errors.fullName && <span>{errors.fullName.message}</span>}
        </label>

        <label>
          Address:
          <input
            className="form-input"
            {...register("address", {
              required: "Address is required.",
              pattern: {
                value: /^[a-zA-Z0-9\s,'-]{5,}$/,
                message: "Enter a valid street address",
              },
            })}
            placeholder="7322 Smoky Hollow St."
          />
          {errors.address && <span>{errors.address.message}</span>}
        </label>

        <label>
          State:
          <input
            className="form-input"
            {...register("state", {
              required: "State is required.",
              pattern: {
                value: /^[a-zA-Z\s'-]{2,}$/,
                message: "State can only contain letters and spaces",
              },
            })}
            placeholder="New York"
          />
          {errors.city && <span>{errors.state.message}</span>}
        </label>

        <label>
          City:
          <input
            className="form-input"
            {...register("city", {
              required: "City is required.",
              pattern: {
                value: /^[a-zA-Z\s'-]{2,}$/,
                message: "City can only contain letters and spaces",
              },
            })}
            placeholder="Syosset"
          />
          {errors.city && <span>{errors.city.message}</span>}
        </label>

        <label>
          Postal Code:
          <input
            {...register("postalCode", {
              required: "Postal code is required.",
              pattern: {
                value: /^[A-Za-z0-9\s-]{3,10}$/,
                message: "Enter a valid postal/ZIP code",
              },
            })}
            placeholder="11791"
          />
          {errors.postalCode && <span>{errors.postalCode.message}</span>}
        </label>

        <h2>Payment Info</h2>
        <label>
          Card Number:
          <input
            {...register("cardNumber", { required: true })}
            inputMode="numeric"
            maxLength={16}
            placeholder="1234123412341234"
          />
          {errors.cardNumber && (
            <span>Enter a valid 13–16 digit card number.</span>
          )}
        </label>
        <label>
          Expiration Date:
          <input
            {...register("expDate", {
              required: "Expiration date is required.",
              validate: validateExpDate,
            })}
            placeholder="MM/YY"
            maxLength={5}
            onInput={formatExpDate}
          />
          {errors.expDate && <span>Expiration date is required.</span>}
        </label>
        <label>
          CVV:
          <input
            {...register("cvv", { required: true, pattern: /^[0-9]{3,4}$/ })}
            inputMode="numeric"
            maxLength={4}
            placeholder="123"
          />
          {errors.cvv && <span>Enter a valid 3–4 digit CVV.</span>}
        </label>

        <button type="submit">Place Order</button>
      </form>

      <style>{`
        .checkout-page {
          max-width: 600px;
          margin: 40px auto;
          padding: 0 20px;
          font-family: Arial, sans-serif;
        }
        h1 {
            text-align: center;
        }
        h1, h2 {
          color: #222;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }
        label {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          color: black;
        }
        input {
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
          margin-top: 4px;
          background: white;
          color: black;
        }
        span {
          color: red;
          font-size: 12px;
        }
        button {
          margin-top: 20px;
          background: blue;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 4px;
          cursor: pointer;
        }
        button:hover {
          background: darkblue;
        }
        li {
            color: black;
        }
        ul > div {
            color: black;
        }
      `}</style>
    </div>
  );
};

export default Checkout;
