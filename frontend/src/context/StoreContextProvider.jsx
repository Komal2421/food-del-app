import { useEffect, useState } from "react";
import { StoreContext } from "./StoreContext";
import { API_URL } from "../config";

const CART_STORAGE_KEY = "foodDelCartItems";

const loadCart = () => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(loadCart);
  const [foodList, setFoodList] = useState([]);
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  // Fetch the menu from the backend on mount.
  useEffect(() => {
    const fetchFoodList = async () => {
      try {
        const res = await fetch(`${API_URL}/api/food/list`);
        const data = await res.json();
        if (data.success) {
          // turn the stored image filename into a full URL the <img> can load
          setFoodList(
            data.data.map((item) => ({
              ...item,
              image: `${API_URL}/images/${item.image}`,
            }))
          );
        }
      } catch (error) {
        console.error("Failed to load menu:", error);
      }
    };
    fetchFoodList();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage write failures (e.g. private mode / quota)
    }
  }, [cartItems]);

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const next = { ...prev };
      const count = (next[itemId] || 0) - 1;
      if (count > 0) {
        next[itemId] = count;
      } else {
        delete next[itemId];
      }
      return next;
    });
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = foodList.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const login = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const contextValue = {
    url: API_URL,
    food_list: foodList,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    token,
    user,
    login,
    logout,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
