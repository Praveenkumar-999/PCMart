'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, Product } from '../../lib/products';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  image: string;
  category: string;
  unit: string;
  sellerPhone?: string;
  sellerEmail?: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
  role?: 'customer' | 'shopkeeper';
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  savings: number;
  appliedPromo: string;
  applyPromoCode: (code: string) => boolean;
  user: User | null;
  login: (email: string) => boolean;
  logout: () => void;
  registerUser: (registeredUser: User) => void;
  storeLocation: string;
  detectLocation: () => void;
  addCustomProduct: (product: Product) => void;
  productsVersion: number;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [storeLocation, setStoreLocation] = useState('Store: Downtown');
  const [productsVersion, setProductsVersion] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Initialize cart, user and store location from localStorage if available
  useEffect(() => {
    const savedCart = localStorage.getItem('pcmart_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart from localStorage', e);
      }
    }

    const savedUser = localStorage.getItem('pcmart_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error loading user from localStorage', e);
      }
    }

    // Load custom products from localStorage and push to PRODUCTS array
    const savedCustomProducts = localStorage.getItem('pcmart_custom_products');
    if (savedCustomProducts) {
      try {
        const customProds = JSON.parse(savedCustomProducts) as Product[];
        customProds.forEach((prod) => {
          if (!PRODUCTS.some((p) => p.id === prod.id)) {
            PRODUCTS.push(prod);
          }
        });
        setProductsVersion((v) => v + 1);
      } catch (e) {
        console.error('Error loading custom products', e);
      }
    }

    const savedFavorites = localStorage.getItem('pcmart_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Error loading favorites from localStorage', e);
      }
    }

    const savedLocation = localStorage.getItem('pcmart_location');
    if (savedLocation) {
      setStoreLocation(savedLocation);
    } else {
      detectLocation();
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pcmart_cart', JSON.stringify(cart));
  }, [cart]);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pcmart_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prevCart, { ...item, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo('');
    setPromoDiscount(0);
  };

  const applyPromoCode = (code: string): boolean => {
    const cleanCode = code.toUpperCase().trim();
    if (cleanCode === 'FRESH10') {
      setAppliedPromo(cleanCode);
      setPromoDiscount(0.10); // 10% off
      return true;
    }
    if (cleanCode === 'SAVE5') {
      setAppliedPromo(cleanCode);
      setPromoDiscount(5); // $5 flat off
      return true;
    }
    return false;
  };

  const registerUser = (registeredUser: User) => {
    const usersStr = localStorage.getItem('pcmart_registered_users') || '[]';
    try {
      const usersList = JSON.parse(usersStr) as User[];
      const updatedList = usersList.filter(u => u.email !== registeredUser.email);
      updatedList.push(registeredUser);
      localStorage.setItem('pcmart_registered_users', JSON.stringify(updatedList));
    } catch (e) {
      localStorage.setItem('pcmart_registered_users', JSON.stringify([registeredUser]));
    }
  };

  const login = (email: string): boolean => {
    const usersStr = localStorage.getItem('pcmart_registered_users') || '[]';
    try {
      const usersList = JSON.parse(usersStr) as User[];
      const foundUser = usersList.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('pcmart_user', JSON.stringify(foundUser));
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pcmart_user');
  };

  const detectLocation = () => {
    setStoreLocation('Store: Locating...');
    
    // First, try browser Geolocation API
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            // Reverse geocode using a free api
            const res = await fetch(`https://geocode.maps.co/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}`);
            if (res.ok) {
              const data = await res.json();
              const city = data.address?.city || data.address?.town || data.address?.state || 'Downtown';
              const newLoc = `Store: ${city}`;
              setStoreLocation(newLoc);
              localStorage.setItem('pcmart_location', newLoc);
              return;
            }
          } catch (e) {
            console.error('Error reverse geocoding geolocation', e);
          }
          // Fallback if geocode maps fails
          const newLoc = 'Store: Bay Area';
          setStoreLocation(newLoc);
          localStorage.setItem('pcmart_location', newLoc);
        },
        async () => {
          // If Geolocation is blocked/fails, fall back to IP Geolocation
          try {
            const res = await fetch('https://ipapi.co/json/');
            if (res.ok) {
              const data = await res.json();
              if (data.city) {
                const newLoc = `Store: ${data.city}`;
                setStoreLocation(newLoc);
                localStorage.setItem('pcmart_location', newLoc);
                return;
              }
            }
          } catch (e) {
            console.error('Error fetching IP location', e);
          }
          const defaultLoc = 'Store: Downtown';
          setStoreLocation(defaultLoc);
          localStorage.setItem('pcmart_location', defaultLoc);
        },
        { timeout: 5000 }
      );
    } else {
      // No browser geolocation, use IP API
      fetch('https://ipapi.co/json/')
        .then(res => res.json())
        .then(data => {
          if (data.city) {
            const newLoc = `Store: ${data.city}`;
            setStoreLocation(newLoc);
            localStorage.setItem('pcmart_location', newLoc);
          } else {
            setStoreLocation('Store: Downtown');
          }
        })
        .catch(() => {
          setStoreLocation('Store: Downtown');
        });
    }
  };

  const addCustomProduct = (newProd: Product) => {
    if (!PRODUCTS.some((p) => p.id === newProd.id)) {
      PRODUCTS.push(newProd);
    }
    const savedCustomProducts = localStorage.getItem('pcmart_custom_products');
    let customProds: Product[] = [];
    if (savedCustomProducts) {
      try {
        customProds = JSON.parse(savedCustomProducts);
      } catch (e) {
        console.error(e);
      }
    }
    // Remove if duplicates exist, then push
    customProds = customProds.filter(p => p.id !== newProd.id);
    customProds.push(newProd);
    localStorage.setItem('pcmart_custom_products', JSON.stringify(customProds));
    setProductsVersion((v) => v + 1);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const isFavorite = (id: string) => {
    return favorites.includes(id);
  };

  // Calculations
  const rawSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Calculate savings from discounts (originalPrice vs current price)
  const savingsFromItems = cart.reduce((sum, item) => {
    if (item.originalPrice) {
      return sum + (item.originalPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  // Apply promo discounts
  let discountAmount = 0;
  if (appliedPromo === 'FRESH10') {
    discountAmount = rawSubtotal * promoDiscount;
  } else if (appliedPromo === 'SAVE5') {
    discountAmount = Math.min(rawSubtotal, promoDiscount);
  }

  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const savings = savingsFromItems + discountAmount;

  // Free delivery over $35, otherwise $2.99 (or $0 if cart empty)
  const deliveryFee = cart.length === 0 ? 0 : subtotal >= 35 ? 0 : 2.99;
  
  // Tax is 8.25% of subtotal
  const tax = subtotal * 0.0825;
  const total = subtotal + deliveryFee + tax;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        deliveryFee,
        tax,
        total,
        savings,
        appliedPromo,
        applyPromoCode,
        user,
        login,
        logout,
        registerUser,
        storeLocation,
        detectLocation,
        addCustomProduct,
        productsVersion,
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
