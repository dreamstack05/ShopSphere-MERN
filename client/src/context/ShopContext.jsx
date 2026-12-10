
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import api from "../api";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("shopsphere_cart") || "[]")
  );

  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("shopsphere_user") || "null")
  );

  useEffect(() => {
    localStorage.setItem("shopsphere_cart", JSON.stringify(cart));
  }, [cart]);

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((old) => {
      const found = old.find(
        (item) => item._id === product._id
      );

      return found
        ? old.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...old, { ...product, quantity: 1 }];
    });
  };

  const changeQty = (id, quantity) => {
    setCart((old) =>
      old.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((old) =>
      old.filter((item) => item._id !== id)
    );
  };

  const login = (data) => {
    localStorage.setItem("shopsphere_token", data.token);
    localStorage.setItem(
      "shopsphere_user",
      JSON.stringify(data.user)
    );
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("shopsphere_token");
    localStorage.removeItem("shopsphere_user");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      cart,
      count,
      subtotal,
      user,
      addToCart,
      changeQty,
      removeFromCart,
      login,
      logout,
      setCart
    }),
    [cart, count, subtotal, user]
  );

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
