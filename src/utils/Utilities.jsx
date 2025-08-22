import { useState, useEffect } from "react";

// Hook to detect mobile view
export const isMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= breakpoint);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
};

// calculates the total price of all the items in the cart. removes the dollar sign and parses the value into a float
export function calculateCartTotal(items) {
  return items.reduce((sum, item) => {
    const priceNumber = parseFloat(item.price.replace("$", ""));
    return sum + (isNaN(priceNumber) ? 0 : priceNumber);
  }, 0);
}

// utils/paymentValidation.js

export const validateExpDate = (value) => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
    return "Must be in MM/YY format.";
  }
  const [mm, yy] = value.split("/").map(Number);
  const now = new Date();
  const currentMM = now.getMonth() + 1;
  const currentYY = now.getFullYear() % 100; // last two digits

  if (yy < currentYY || (yy === currentYY && mm < currentMM)) {
    return "Card has expired.";
  }
  return true;
};

export const formatExpDate = (e) => {
  let val = e.target.value.replace(/\D/g, ""); // keep digits only
  if (val.length >= 3) {
    val = val.slice(0, 2) + "/" + val.slice(2, 4);
  }
  e.target.value = val;
};
