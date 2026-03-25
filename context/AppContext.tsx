import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  phone?: string;
  profilePicture?: string;
}

export type OrderStatus = 'Order Received' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  placedAt: string;
}

interface AppContextType {
  cart: CartItem[];
  favorites: string[];
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
  register: (name: string, email: string, phone: string, password: string) => { success: boolean; message: string };
  login: (email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (name: string, email: string, phone: string, profilePicture?: string) => { success: boolean; message: string };
  placeOrder: (restaurantName: string, items: CartItem[], total: number) => { success: boolean; message: string };
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  generateInvoice: (orderId: string) => string;
  addToCart: (item: FoodItem) => void;
  removeFromCart: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  toggleFavorite: (itemId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [savedCredentials, setSavedCredentials] = useState<{
    name: string;
    email: string;
    phone: string;
    password: string;
  } | null>(null);

  const register = (name: string, email: string, phone: string, password: string) => {
    if (!name || !email || !phone || !password) {
      return { success: false, message: 'Please complete all fields.' };
    }
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters.' };
    }
    setSavedCredentials({ name, email: email.toLowerCase(), phone, password });
    setUser({ name, email: email.toLowerCase(), phone });
    return { success: true, message: 'Account created successfully.' };
  };

  const login = (email: string, password: string) => {
    if (!email || !password) {
      return { success: false, message: 'Please enter email and password.' };
    }
    if (
      !savedCredentials ||
      savedCredentials.email.toLowerCase() !== email.toLowerCase() ||
      savedCredentials.password !== password
    ) {
      return { success: false, message: 'Invalid email or password.' };
    }
    setUser({ 
      name: savedCredentials.name, 
      email: savedCredentials.email, 
      phone: savedCredentials.phone 
    });
    return { success: true, message: 'Logged in successfully.' };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (name: string, email: string, phone: string, profilePicture?: string) => {
    if (!name || !email || !phone) {
      return { success: false, message: 'Please fill in all fields.' };
    }
    
    if (savedCredentials) {
      setSavedCredentials({ ...savedCredentials, name, email: email.toLowerCase(), phone });
    }
    setUser({ name, email: email.toLowerCase(), phone, profilePicture });
    return { success: true, message: 'Profile updated successfully.' };
  };

  const placeOrder = (restaurantName: string, items: CartItem[], total: number) => {
    if (!user) {
      return { success: false, message: 'Please log in to place orders.' };
    }
    if (!items.length) {
      return { success: false, message: 'Your cart is empty.' };
    }

    const newOrder: Order = {
      id: `${Date.now()}`,
      restaurantName,
      items,
      total,
      status: 'Order Received',
      placedAt: new Date().toLocaleString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return { success: true, message: 'Order placed successfully!' };
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const generateInvoice = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return 'Order not found.';

    const itemLines = order.items
      .map((item) => `${item.quantity} x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`)
      .join('\n');

    return `Invoice #${order.id}\nRestaurant: ${order.restaurantName}\nPlaced At: ${order.placedAt}\n\nItems:\n${itemLines}\n\nTotal: $${order.total.toFixed(2)}\nStatus: ${order.status}`;
  };

  const addToCart = (item: FoodItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const increaseQuantity = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const toggleFavorite = (itemId: string) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(itemId)
        ? prevFavorites.filter((id) => id !== itemId)
        : [...prevFavorites, itemId]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        favorites,
        user,
        orders,
        isAuthenticated: user !== null,
        register,
        login,
        logout,
        updateProfile,
        placeOrder,
        updateOrderStatus,
        generateInvoice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        toggleFavorite,
        clearCart,
        getCartTotal,
        getCartItemsCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
