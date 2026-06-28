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

// Decode a JWT's exp claim and check if it's in the past. Treat anything
// unparseable as expired so a bad token never looks "logged in".
const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return !payload.exp || payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(loadCart);
  const [foodList, setFoodList] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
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

  const clearCart = () => setCartItems({});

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
    clearCart(); // don't leak one user's cart to the next session
  };

  // On mount (and whenever the token changes), drop an expired/invalid session.
  useEffect(() => {
    if (token && isTokenExpired(token)) {
      logout();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Run an action only if signed in; otherwise open the login modal.
  const requireAuth = (action) => {
    if (user && token && !isTokenExpired(token)) {
      action();
    } else {
      if (token) logout();
      setShowLogin(true);
    }
  };

  // Call after an authed API response — if the server rejected the token,
  // sign the user out and prompt re-login.
  const handleAuthFailure = (message = "") => {
    if (/not authorized|invalid or expired token/i.test(message)) {
      logout();
      setShowLogin(true);
      return true;
    }
    return false;
  };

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

  // total number of units in the cart (independent of the menu loading)
  const getCartCount = () =>
    Object.values(cartItems).reduce((sum, n) => sum + n, 0);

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

  const contextValue = {
    url: API_URL,
    food_list: foodList,
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getCartCount,
    getTotalCartAmount,
    token,
    user,
    login,
    logout,
    showLogin,
    setShowLogin,
    requireAuth,
    handleAuthFailure,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
