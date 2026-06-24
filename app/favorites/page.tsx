'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../../lib/products';

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useCart();

  // Find the favorited product details
  const favoritedProducts = PRODUCTS.filter((product) =>
    favorites.includes(product.id)
  );

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl flex-grow">
        {/* Page Header */}
        <section className="mb-xl flex flex-col items-center text-center">
          <span className="text-secondary font-label-md uppercase tracking-widest font-bold">Your Selection</span>
          <h1 className="font-display-lg text-display-lg text-primary mb-sm font-bold text-4xl md:text-5xl text-center stitch-glow-line pb-2 inline-block">
            Favorite Items
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl text-center">
            Your personal collection of premium fresh produce, dairy, bakery, and meats. Quickly add them to your cart below.
          </p>
        </section>

        {favoritedProducts.length === 0 ? (
          /* Empty State */
          <section className="flex flex-col items-center justify-center py-20 bg-surface-container-lowest/40 rounded-3xl border border-outline-variant/10 shadow-sm p-8 text-center max-w-2xl mx-auto">
            <span className="material-symbols-outlined text-[72px] text-primary mb-4 animate-pulse">favorite</span>
            <h3 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">No Favorites Yet</h3>
            <p className="text-body-md text-on-surface-variant max-w-md mb-8 leading-relaxed">
              Tap the love symbol on any product card while browsing our selection, and it will show up here for quick ordering.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/produce"
                className="bg-primary hover:bg-opacity-95 text-white py-3 px-8 rounded-full font-label-md transition-all active:scale-95 inline-block font-bold cursor-pointer"
              >
                Browse Produce
              </Link>
              <Link
                href="/pantry"
                className="bg-secondary/15 hover:bg-secondary/25 text-secondary py-3 px-8 rounded-full font-label-md transition-all active:scale-95 inline-block font-bold cursor-pointer"
              >
                Browse Pantry
              </Link>
            </div>
          </section>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
            {favoritedProducts.map((product, idx) => {
              const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                 idx % 4 === 1 ? 'animation-delay-200' :
                                 idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-400';
              return (
                <div
                  key={product.id}
                  className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                >
                  <div className="card-3d-card bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 flex flex-col justify-between shadow-sm hover:shadow-md transition-all h-full p-4 relative">
                    {/* Love Toggle Icon (always visible since it's favorited) */}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-6 right-6 p-2 rounded-full bg-white/95 text-error shadow-md cursor-pointer hover:scale-110 active:scale-90 transition-all z-10 flex items-center justify-center"
                      title="Remove from favorites"
                    >
                      <span className="material-symbols-outlined text-[20px] material-symbols-filled">favorite</span>
                    </button>

                    <div className="card-3d-content">
                      <div className="h-48 overflow-hidden relative rounded-xl mb-4 bg-surface-container-low">
                        <Link href={`/product/${product.id}`}>
                          <img
                            className="w-full h-full object-cover card-3d-image cursor-pointer"
                            alt={product.name}
                            src={product.image}
                          />
                        </Link>
                        {product.originalPrice && (
                          <div className="absolute top-4 left-4 bg-secondary px-3 py-1 rounded text-white font-label-sm text-xs font-bold shadow-md card-3d-badge">
                            Deal
                          </div>
                        )}
                      </div>

                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-headline-md text-headline-md text-on-surface font-bold text-[16px] line-clamp-1 hover:text-primary transition-colors cursor-pointer mb-1">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex items-baseline gap-1.5 mb-2">
                        <span className="text-primary font-bold text-headline-md">
                          ₹{product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-on-surface-variant line-through text-xs">
                            ₹{product.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-on-surface-variant text-xs font-medium">/ {product.unit}</span>
                      </div>
                      
                      <p className="text-body-md font-body-md text-on-surface-variant mb-md text-xs line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        category: product.category,
                        unit: product.unit
                      })}
                      className="mt-auto w-full bg-secondary text-white font-label-md py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-xs font-bold cursor-pointer card-3d-content"
                    >
                      <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
