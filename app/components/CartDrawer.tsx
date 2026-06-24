'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    if (isCartOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, setIsCartOpen]);

  return (
    <div
      className={`fixed inset-0 z-[100] transition-all duration-300 ${
        isCartOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
    >
      {/* Backdrop overlay */}
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer content */}
      <div
        ref={drawerRef}
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-white dark:bg-surface-dim shadow-2xl transition-transform duration-500 flex flex-col z-10 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-md border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md text-primary stitch-glow-line pb-1 inline-block">Your Basket</h2>
          <button
            className="material-symbols-outlined p-2 hover:bg-surface-container rounded-full text-on-surface cursor-pointer transition-colors"
            onClick={() => setIsCartOpen(false)}
          >
            close
          </button>
        </div>

        {/* Cart items list / Empty state */}
        <div className="flex-1 overflow-y-auto p-md flex flex-col gap-sm">
          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-md text-center opacity-70">
              <span className="material-symbols-outlined text-[64px] text-outline-variant">
                shopping_cart_off
              </span>
              <div>
                <p className="font-headline-md text-headline-md text-on-surface">Your basket is empty</p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                  Looks like you haven't added any fresh produce yet.
                </p>
              </div>
              <button
                className="mt-md bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
                onClick={() => setIsCartOpen(false)}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => {
              const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                 idx % 4 === 1 ? 'animation-delay-200' :
                                 idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-md p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary-fixed-dim transition-all animate-float-card ${delayClass}`}
                >
                {/* Product Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container-high shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow">
                  <h4 className="font-label-md text-on-surface line-clamp-1">{item.name}</h4>
                  <p className="text-on-surface-variant text-[12px]">{item.unit}</p>
                  <span className="text-primary font-bold text-[14px] mt-0.5 block">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-xs bg-white rounded-full border border-outline-variant/50 p-0.5">
                  <button
                    className="material-symbols-outlined text-primary hover:bg-surface-container rounded-full p-1 cursor-pointer text-[18px]"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    remove
                  </button>
                  <span className="font-bold text-[14px] w-6 text-center text-on-surface">
                    {item.quantity}
                  </span>
                  <button
                    className="material-symbols-outlined text-primary hover:bg-surface-container rounded-full p-1 cursor-pointer text-[18px]"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    add
                  </button>
                </div>

                {/* Remove button */}
                <button
                  className="material-symbols-outlined text-error hover:bg-error-container/20 rounded-full p-1 cursor-pointer text-[20px]"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  delete
                </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div className="p-md border-t border-outline-variant bg-surface-container-low">
            <div className="flex justify-between items-center mb-md">
              <span className="font-label-md text-label-md text-on-surface-variant">
                Estimated Total
              </span>
              <span className="font-headline-md text-headline-md text-primary">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-headline-md text-headline-md shadow-lg hover:bg-opacity-90 active:scale-95 transition-all text-center block cursor-pointer"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
