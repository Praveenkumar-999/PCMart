'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { PRODUCTS, Product } from '../../lib/products';

export default function PantryPage() {
  const { addToCart, setIsCartOpen, productsVersion, toggleFavorite, isFavorite } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter products by pantry category
  const pantryProducts = useMemo(() => {
    // Only show items in Pantry category
    let list = PRODUCTS.filter(p => p.category.toLowerCase().includes('pantry'));

    if (selectedCategory === 'Rice') {
      list = list.filter(p => p.id === 'basmati-rice');
    } else if (selectedCategory === 'Atta') {
      list = list.filter(p => p.id === 'premium-atta');
    } else if (selectedCategory === 'Cereals') {
      list = list.filter(p => p.id === 'multi-grain-cereal');
    } else if (selectedCategory === 'Biscuits') {
      list = list.filter(p => p.id === 'assorted-biscuits');
    } else if (selectedCategory === 'Snacks') {
      list = list.filter(p => p.id === 'potato-chips' || p.id === 'assorted-biscuits');
    }

    return list;
  }, [selectedCategory, productsVersion]);

  const handleAdd = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      unit: product.unit
    });
  };

  const getBundle = () => {
    const bundleProduct = PRODUCTS.find(p => p.id === 'essentials-bundle');
    if (bundleProduct) {
      handleAdd(bundleProduct);
    }
  };

  return (
    <>
      <Header />

      <div className="flex pt-10 min-h-screen max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        {/* SideNavBar (Hidden on Mobile) */}
        <aside className="hidden lg:flex flex-col gap-base p-md mt-lg w-64 left-0 top-24 sticky h-fit bg-surface-container-low rounded-2xl border border-outline-variant/25">
          <div className="mb-lg">
            <h2 className="font-headline-md text-headline-md text-primary font-bold stitch-glow-line pb-1 inline-block">Pantry Essentials</h2>
            <p className="text-label-sm font-label-sm text-on-surface-variant">Browse by Category</p>
          </div>
          <nav className="flex flex-col gap-xs">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">widgets</span>
              <span className="font-label-md text-label-md">All Pantry</span>
            </button>
            <button
              onClick={() => setSelectedCategory('Rice')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'Rice'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">grass</span>
              <span className="font-label-md text-label-md">Rice</span>
            </button>
            <button
              onClick={() => setSelectedCategory('Atta')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'Atta'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">bakery_dining</span>
              <span className="font-label-md text-label-md">Atta</span>
            </button>
            <button
              onClick={() => setSelectedCategory('Cereals')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'Cereals'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">breakfast_dining</span>
              <span className="font-label-md text-label-md">Cereals</span>
            </button>
            <button
              onClick={() => setSelectedCategory('Biscuits')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'Biscuits'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">cookie</span>
              <span className="font-label-md text-label-md">Biscuits</span>
            </button>
            <button
              onClick={() => setSelectedCategory('Snacks')}
              className={`flex items-center gap-sm p-sm rounded-xl font-bold transition-all duration-200 text-left cursor-pointer ${
                selectedCategory === 'Snacks'
                  ? 'bg-primary-container text-white'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">fastfood</span>
              <span className="font-label-md text-label-md">Snacks</span>
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-lg py-lg">
          {/* Header Section */}
          <section className="mb-xl flex flex-col items-center text-center">
            <h1 className="font-display-lg text-display-lg text-primary mb-sm font-bold text-4xl md:text-5xl text-center stitch-glow-line pb-2 inline-block">
              The Pantry
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl text-center">
              High-quality basics for your kitchen. We source only the freshest grains, cereals, and snacks to keep your home running smoothly.
            </p>
            <div className="flex flex-wrap gap-sm mt-lg justify-center">
              <span className="px-md py-xs bg-primary-fixed text-on-primary-fixed-variant rounded-full text-label-md font-label-md font-semibold text-xs">
                Organic
              </span>
              <span className="px-md py-xs bg-surface-container-highest text-on-surface-variant rounded-full text-label-md font-label-md font-semibold text-xs">
                Gluten-Free
              </span>
              <span className="px-md py-xs bg-surface-container-highest text-on-surface-variant rounded-full text-label-md font-label-md font-semibold text-xs">
                Bulk Savings
              </span>
            </div>
          </section>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {pantryProducts.map((product, idx) => {
              const delayClass = idx % 3 === 0 ? 'animation-delay-100' :
                                 idx % 3 === 1 ? 'animation-delay-200' : 'animation-delay-300';
              return (
                <div
                  key={product.id}
                  className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                >
                  <div className="card-3d-card bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 flex flex-col justify-between shadow-sm hover:shadow-md transition-all h-full p-4">
                  <div className="card-3d-content">
                    <div className="h-64 overflow-hidden relative rounded-xl mb-4 group">
                      <Link href={`/product/${product.id}`}>
                        <img className="w-full h-full object-cover card-3d-image cursor-pointer" alt={product.name} src={product.image} />
                      </Link>
                      {product.id === 'basmati-rice' && (
                        <div className="absolute top-md right-md bg-secondary px-sm py-xs rounded-lg text-white font-label-md text-xs font-bold shadow-md card-3d-badge">
                          Best Seller
                        </div>
                      )}
                      {product.originalPrice && (
                        <div className="absolute top-md left-md bg-secondary px-sm py-xs rounded-lg text-white font-label-md text-xs font-bold shadow-md card-3d-badge">
                          Sale
                        </div>
                      )}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className={`absolute top-4 right-4 p-2 rounded-full bg-white/80 text-on-surface-variant transition-all cursor-pointer hover:text-primary z-10 flex items-center justify-center hover:scale-110 active:scale-90 ${
                          isFavorite(product.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                        title={isFavorite(product.id) ? "Remove from Favorites" : "Add to Favorites"}
                      >
                        <span className={`material-symbols-outlined text-[20px] ${isFavorite(product.id) ? 'material-symbols-filled' : ''}`}>favorite</span>
                      </button>
                    </div>
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-bold text-[18px] line-clamp-1 text-center mb-1 hover:text-primary transition-colors cursor-pointer">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex flex-col items-center justify-center gap-0.5 mb-2">
                      <span className="text-primary font-bold text-headline-md">
                        ₹{product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-on-surface-variant line-through text-xs">
                          ₹{product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <p className="text-body-md font-body-md text-on-surface-variant mb-md text-sm line-clamp-2 text-center">
                      {product.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAdd(product)}
                    className="mt-auto w-full bg-secondary text-white font-label-md py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-xs font-bold cursor-pointer card-3d-content"
                  >
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}

            {/* Quick Pantry Restock Asymmetric Card */}
            {selectedCategory === 'All' && (
              <div className="col-span-full relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group bg-primary p-12 md:p-16 flex flex-col justify-center items-center text-center border border-primary/20 min-h-[280px]">
                <div className="relative z-10 text-white space-y-6 w-full max-w-3xl mx-auto">
                  <h4 className="font-headline-lg text-white font-extrabold text-4xl md:text-5xl leading-tight">
                    Can't Decide?
                  </h4>
                  <p className="text-white/90 font-body-lg text-lg md:text-xl leading-relaxed w-full">
                    Try our <strong>'Essentials Bundle'</strong> for a curated selection of pantry must-haves at <strong>15% off</strong>. Everything you need, handpicked for you.
                  </p>
                  <button
                    onClick={getBundle}
                    className="px-12 py-4 bg-white text-primary font-bold rounded-full group-hover:scale-105 transition-transform cursor-pointer active:scale-95 shadow-md text-lg inline-block"
                  >
                    Get the Bundle
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 -ml-16 -mb-16"></div>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}
