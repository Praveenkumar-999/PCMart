'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../../lib/products';

export default function LogoutPage() {
  const { logout, addToCart } = useCart();
  const carouselRef = useRef<HTMLDivElement>(null);

  // Clear user context on mount
  useEffect(() => {
    logout();
  }, []);

  // Recommended products list matching the Stitch design
  const recommendedIds = [
    'farm-fresh-whole-milk',
    'honey-nut-artisan-cereal',
    'roasted-almond-snack-pack',
    'premium-basmati-rice-5kg-promo'
  ];

  const recProducts = PRODUCTS.filter((p) => recommendedIds.includes(p.id));

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />

      <main className="flex-grow pt-32 pb-xl px-margin-mobile md:px-margin-desktop">
        <section className="max-w-4xl mx-auto text-center mb-xl">
          <div className="mb-md inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-sm font-bold text-4xl md:text-5xl">
            Successfully Logged Out
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-xl mx-auto">
            Thank you for shopping at PCMart. We hope to see you again soon for your fresh pantry essentials.
          </p>
          <div className="flex flex-col sm:flex-row gap-md justify-center items-center max-w-md mx-auto">
            <Link
              className="w-full sm:w-auto px-xl py-md bg-secondary text-white font-label-md text-label-md rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all text-center font-bold"
              href="/login"
            >
              Sign Back In
            </Link>
            <Link
              className="w-full sm:w-auto px-xl py-md border-2 border-primary text-primary font-label-md text-label-md rounded-xl hover:bg-primary/5 active:scale-95 transition-all text-center font-bold"
              href="/"
            >
              Return to Home
            </Link>
          </div>
        </section>

        {/* Recommended Items Carousel */}
        <section className="mt-xl max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-lg">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold text-2xl md:text-3xl">
                Recommended for Your Next Shop
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Handpicked essentials based on your favorites.
              </p>
            </div>
            <div className="hidden md:flex gap-sm">
              <button
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer"
                title="Scroll Left"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                onClick={scrollRight}
                className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer"
                title="Scroll Right"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-gutter overflow-x-auto hide-scrollbar pb-md snap-x snap-mandatory"
          >
            {recProducts.map((product) => (
              <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start flex-shrink-0">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden product-card-hover border border-surface-variant/50 flex flex-col h-full shadow-sm hover:shadow-md transition-all">
                  <div className="h-48 bg-surface-container overflow-hidden">
                    <img className="w-full h-full object-cover" alt={product.name} src={product.image} />
                  </div>
                  <div className="p-md flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-xs">
                        <span className="bg-primary/10 text-primary text-label-sm font-label-sm px-sm py-xs rounded-full font-semibold">
                          {product.category.split(' • ')[0]}
                        </span>
                        <span className="font-headline-md text-headline-md text-primary font-bold">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                      <h3 className="font-label-md text-label-md text-on-surface mb-base font-bold text-left">
                        {product.name}
                      </h3>
                    </div>
                    <button
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          category: product.category,
                          unit: product.unit
                        })
                      }
                      className="w-full mt-sm py-2 border border-primary text-primary rounded-lg font-label-md hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-base font-semibold cursor-pointer active:scale-95"
                    >
                      <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
