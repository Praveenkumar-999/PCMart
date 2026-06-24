'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    tax,
    total,
    savings,
    user,
    logout
  } = useCart();

  const handleLogout = () => {
    logout();
    router.push('/logout');
  };

  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header />

      <main className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg animate-fade-in-up">
        <h1 className="font-display-lg text-display-lg text-on-surface mb-lg font-bold text-3xl md:text-5xl animate-fade-in-up stitch-glow-line pb-2 inline-block">
          Shopping Basket
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl animate-fade-in-up animation-delay-100">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-md">
            {cart.length === 0 ? (
              <div className="bg-surface-container-lowest p-xl rounded-2xl text-center border border-dashed border-outline-variant/50 py-16">
                <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4">
                  shopping_basket
                </span>
                <p className="font-headline-md text-headline-md text-on-surface mb-2 font-bold">
                  Your basket is empty
                </p>
                <p className="font-body-md text-on-surface-variant mb-lg">
                  Fill it with fresh fruits, bakery items, dairy, and organic veggies.
                </p>
                <Link
                  href="/produce"
                  className="bg-primary text-white px-8 py-3 rounded-full font-label-md hover:scale-105 active:scale-95 hover:bg-primary-container transition-all inline-block cursor-pointer font-bold shadow-md"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-sm">
                {cart.map((item, idx) => {
                  const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                     idx % 4 === 1 ? 'animation-delay-200' :
                                     idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';
                  return (
                    <div
                      key={item.id}
                      className={`bg-surface-container-lowest p-md rounded-2xl shadow-sm border border-outline-variant/10 hover:border-primary-fixed-dim transition-all flex flex-col sm:flex-row items-center gap-md animate-float-card ${delayClass}`}
                    >
                    {/* Product Image */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-surface-container-high shrink-0 border border-outline-variant/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Details */}
                    <div className="flex-grow text-center sm:text-left">
                      <h4 className="font-headline-md text-[18px] text-on-surface font-bold">
                        {item.name}
                      </h4>
                      <p className="text-on-surface-variant text-[12px]">{item.category}</p>
                      <p className="text-outline text-[12px] mt-0.5">{item.unit}</p>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-sm bg-surface-container rounded-full px-4 py-1.5 my-2 sm:my-0">
                      <button
                        type="button"
                        className="material-symbols-outlined text-primary hover:bg-white rounded-full p-1 cursor-pointer text-[18px] select-none"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        remove
                      </button>
                      <span className="font-label-md w-8 text-center text-on-surface font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="material-symbols-outlined text-primary hover:bg-white rounded-full p-1 cursor-pointer text-[18px] select-none"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        add
                      </button>
                    </div>

                    {/* Pricing details */}
                    <div className="text-center sm:text-right shrink-0">
                      <span className="font-headline-md text-[20px] text-primary font-bold block">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="text-on-surface-variant text-xs">
                        ₹{item.price.toFixed(2)} / {item.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="block mt-2 text-error text-[12px] font-label-md hover:underline cursor-pointer w-full text-center sm:text-right font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar Order Totals */}
          <aside className="lg:col-span-4 space-y-md">
            <div className="bg-surface-container-highest p-lg rounded-2xl shadow-lg border border-outline-variant/20">
              <h2 className="font-headline-md text-headline-md mb-lg font-bold text-on-surface stitch-glow-line pb-1 inline-block">
                Order Summary
              </h2>

              <div className="space-y-md border-b border-outline-variant/35 pb-md">
                <div className="flex justify-between font-body-md text-on-surface-variant text-[15px]">
                  <span>Subtotal ({cartTotalQty} items)</span>
                  <span className="text-on-surface font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body-md text-on-surface-variant text-[15px]">
                  <span>Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-primary font-semibold">FREE</span>
                  ) : (
                    <span className="text-on-surface font-semibold">₹{deliveryFee.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between font-body-md text-on-surface-variant text-[15px]">
                  <span>Estimated Taxes (8.25%)</span>
                  <span className="text-on-surface font-semibold">₹{tax.toFixed(2)}</span>
                </div>

                {savings > 0 && (
                  <div className="flex justify-between font-body-md text-primary text-[15px] font-semibold bg-primary-fixed-dim/20 px-3 py-1.5 rounded-lg">
                    <span>Total Savings</span>
                    <span>-₹{savings.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="pt-md pb-lg flex justify-between items-end">
                <div>
                  <span className="font-label-md text-on-surface-variant uppercase block text-[11px] font-semibold">
                    Total Amount
                  </span>
                  <span className="font-display-lg text-[32px] text-primary font-bold">
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-sm">
                <Link
                  href="/checkout"
                  className={`w-full bg-secondary text-white py-4 rounded-xl font-bold text-center block cursor-pointer transition-all duration-300 hover:scale-102 hover:brightness-110 active:scale-[0.98] shadow-md hover:shadow-lg ${
                    cart.length === 0 ? 'opacity-50 pointer-events-none' : ''
                  }`}
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/produce"
                  className="w-full border-2 border-primary text-primary py-3 rounded-xl font-bold text-center block transition-all duration-300 hover:scale-102 hover:bg-primary/5 active:scale-[0.98] text-sm"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* User Details Dropdown / Section */}
            {user ? (
              <div className="bg-surface-container-low p-md rounded-2xl border border-outline-variant/30 space-y-sm">
                <div className="flex items-center justify-between pb-xs border-b border-outline-variant/20">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">person</span>
                    <h3 className="font-label-md text-on-surface font-bold">Customer Details</h3>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-error font-label-sm hover:underline font-bold text-xs cursor-pointer"
                  >
                    Log Out
                  </button>
                </div>
                <div className="text-xs text-on-surface-variant space-y-1">
                  <p className="font-bold text-on-surface">{user.name}</p>
                  <p>{user.email}</p>
                  <p>{user.phone}</p>
                  {user.address ? (
                    <>
                      <p className="font-bold text-on-surface mt-2">Delivery Address:</p>
                      <p>{user.address}</p>
                      <p>{user.city}, {user.zip}</p>
                    </>
                  ) : (
                    <p className="text-warning font-semibold mt-2 italic">
                      No address provided yet. You can add it during checkout.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-surface-container-low p-md rounded-2xl border border-outline-variant/30 text-center space-y-sm">
                <p className="text-xs text-on-surface-variant font-medium">
                  Sign in to prefill your delivery details and access saved addresses.
                </p>
                <Link
                  href="/login"
                  className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors w-full py-2.5 rounded-xl text-xs font-bold block text-center"
                >
                  Sign In
                </Link>
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
