'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { PRODUCTS, Product } from '../../../lib/products';

interface CategoryDetails {
  title: string;
  subtitle: string;
  image: string;
  colorClass: string;
  accentClass: string;
}

const CATEGORY_MAP: Record<string, CategoryDetails> = {
  all: {
    title: 'PCMart Marketplace',
    subtitle: 'Browse our complete catalog of fresh produce, organic dairy, premium meats, and bakery items.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
    colorClass: 'from-emerald-950/70 to-transparent',
    accentClass: 'bg-primary'
  },
  dairy: {
    title: 'Artisanal Dairy',
    subtitle: 'Creamy milk, grass-fed butter, and gourmet cheeses sourced from local family farms.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFyucyVwJPTeEGlt3568jVjN3zWV7Y_gJ9vISMbwioc4F7s1ETrXUBwAH2236ERy0JhTPpzXWZm6Kl8689gAHIwpAItid1JNESDH_do7-VoTOB6dfDX0A01_HLxkZ0ACTyCzLjr52VkjTHNrXWUCi-A-YrB4JMAI9IOwuSk1uV1OLdIywf91UX2vJ5NN-Vw9LYh3jyuS4M7-DlHRS8jAQm0s2T4w9i6XFbgVAxS6oOGdw--9cEK9K8ARRkLGSTyMQx-CrKlEhY7jg',
    colorClass: 'from-blue-900/60 to-transparent',
    accentClass: 'bg-primary'
  },
  meat: {
    title: 'Premium Meat & Seafood',
    subtitle: 'Grass-fed beef, organic poultry, and wild-caught fresh seafood cut to order.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDan8cRHZ42v034IoCPcicsEbGK4nAJ-HZkj36stbk2NoRCrLT1Nqs0E6LCALunj5g9EpsKONdtCvRSMf_a2woo_cUkoqFt7TNKgHbrjcBFmB81WIRUExJ8I9SuWv2VaXOHzvY0mEouHDWOPD-qxODuKnWL8JMk-O-yC4Ax9OgryrtSjDgNpszTRq09fRXnN8tSc4Eie3MgdFdvqsVXLQ1D6eEAn3krwv8v7CZ0VPsmd_F4CsucnJkk8A_-PyJKP2S8y8w9JcXpg6Y',
    colorClass: 'from-red-950/60 to-transparent',
    accentClass: 'bg-secondary'
  },
  bakery: {
    title: 'Fresh Bakery & Bread',
    subtitle: 'Artisan sourdough loaves, sweet pastries, and muffins baked fresh daily at 4 AM.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHg5hbyIJExeJKBFlHbbd6CxQm17Wi4X8mM_s6YnoOyWZdWr3VUYgX0xzAtX7k8suo8rZo_7BbiQ7EkU7fZ14UOYgUzilEYY5ZxMUVTXapXFVDYh3Hg5x5cTiFcsdVchkkDalCKdzy6Aj2ZIr9BWLShQRnRXab8Bf7Tmcfy0dAC6YkBX7i61-lomzpEqt2QXknhMdUHOqGGBOvHu8D3aeGctA33LEH8PpTAfNCLjvPWXYd6wQ9SDFVaf6Bs7kEVmUxqPY3q8IblN8',
    colorClass: 'from-amber-900/60 to-transparent',
    accentClass: 'bg-amber-600'
  },
  frozen: {
    title: 'Frozen Foods',
    subtitle: 'Flash-frozen fruits, delicious quick breakfasts, and premium desserts preserved at peak freshness.',
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&q=80&w=1200',
    colorClass: 'from-cyan-900/60 to-transparent',
    accentClass: 'bg-cyan-600'
  }
};

function CategoryDetailsContent() {
  const { addToCart, productsVersion, cart, toggleFavorite, isFavorite } = useCart();
  const params = useParams();
  const searchParams = useSearchParams();
  
  const categorySlug = (params.category as string || 'dairy').toLowerCase();
  const details = CATEGORY_MAP[categorySlug] || CATEGORY_MAP['dairy'];

  const urlSearchQuery = searchParams.get('search') || '';

  // Filters State
  const [organicFilter, setOrganicFilter] = useState(false);
  const [conventionalFilter, setConventionalFilter] = useState(false);
  const [priceLimit, setPriceLimit] = useState(500);
  const [sortBy, setSortBy] = useState<string>('Most Popular');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sync search input with URL search parameter
  useEffect(() => {
    setSearchQuery(urlSearchQuery);
  }, [urlSearchQuery]);

  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter products based on active filters & slug
  const filteredProducts = useMemo(() => {
    // Find all products matching categorySlug (case-insensitive check)
    let list = categorySlug === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter(p => p.category.toLowerCase().includes(categorySlug));

    // Handle check for "seafood" or "poultry" within meat category
    if (categorySlug === 'meat') {
      list = PRODUCTS.filter(p => 
        p.category.toLowerCase().includes('meat') || 
        p.category.toLowerCase().includes('poultry') || 
        p.category.toLowerCase().includes('seafood')
      );
    }

    // Apply Checkbox filters (Organic / Conventional)
    if (organicFilter || conventionalFilter) {
      list = list.filter(p => {
        const isOrg = p.category.toLowerCase().includes('organic') || p.name.toLowerCase().includes('organic');
        const isConv = !isOrg;

        if (organicFilter && isOrg) return true;
        if (conventionalFilter && isConv) return true;
        return false;
      });
    }

    // Apply search query
    if (searchQuery) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Price Limit
    list = list.filter(p => p.price <= priceLimit);

    // Sorting
    if (sortBy === 'Price: Low to High') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [categorySlug, organicFilter, conventionalFilter, priceLimit, sortBy, searchQuery, productsVersion]);

  const resetFilters = () => {
    setOrganicFilter(false);
    setConventionalFilter(false);
    setPriceLimit(500);
    setSortBy('Most Popular');
    setSearchQuery('');
  };

  return (
    <>
      <Header />

      {/* Cinematic Hero Header */}
      <div className="relative h-[300px] md:h-[380px] w-full overflow-hidden mb-xl">
        <img
          alt={details.title}
          className="w-full h-full object-cover"
          src={details.image}
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full flex flex-col items-center text-center">
            <div className="max-w-4xl text-white flex flex-col items-center">
              <h1 className="font-display-lg text-5xl md:text-7xl leading-tight mb-4 font-bold text-white text-center animate-fade-in-up stitch-glow-line pb-2 inline-block">
                {details.title}
              </h1>
              <p className="text-white/95 font-body-lg text-lg md:text-2xl max-w-3xl mb-8 leading-relaxed text-center animate-fade-in-up animation-delay-100">
                {details.subtitle}
              </p>
              <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-200">
                <span className="px-6 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-label-md">
                  {filteredProducts.length} items available
                </span>
                <div className={`flex items-center gap-2 ${details.accentClass} text-white px-6 py-2 rounded-full font-label-md font-bold shadow-md`}>
                  <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                  Quality Assured
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col lg:flex-row gap-8 pb-xl animate-fade-in-up animation-delay-200">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-lg bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
          <div className="sticky top-32 space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold stitch-glow-line pb-1 inline-block">Filters</h2>
              <button
                onClick={resetFilters}
                className="text-primary font-label-sm text-label-sm hover:underline cursor-pointer font-semibold"
              >
                Reset All
              </button>
            </div>

            {/* Category Search Filter */}
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                search
              </span>
              <input
                className="w-full bg-white dark:bg-surface-dim border border-outline-variant rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-[14px] text-on-surface"
                placeholder={`Search in ${details.title.toLowerCase()}...`}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Classification Filter */}
            <div className="border-t border-outline-variant/30 pt-md">
              <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-widest mb-4 opacity-60 font-bold">
                Classification
              </h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={organicFilter}
                      onChange={(e) => setOrganicFilter(e.target.checked)}
                      className="w-5 h-5 rounded-full border-outline text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                      Organic
                    </span>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={conventionalFilter}
                      onChange={(e) => setConventionalFilter(e.target.checked)}
                      className="w-5 h-5 rounded-full border-outline text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                      Conventional
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="border-t border-outline-variant/30 pt-md pb-md">
              <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-widest mb-4 opacity-60 font-bold">
                Price Limit: ₹{priceLimit}
              </h3>
              <div className="px-2">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceLimit}
                  onChange={(e) => setPriceLimit(Number(e.target.value))}
                  className="w-full h-1 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-4 font-label-sm text-label-sm text-on-surface-variant">
                  <span>₹0.00</span>
                  <span>₹500.00</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Section */}
        <section className="flex-grow">
          {/* Filter Bar & Sort */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-xl gap-md">
            {/* Filter tags indicators */}
            <div className="flex gap-2 flex-wrap">
              {organicFilter && (
                <span className="px-5 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full font-label-sm text-label-sm flex items-center gap-2 font-semibold">
                  Organic
                  <button
                    onClick={() => setOrganicFilter(false)}
                    className="material-symbols-outlined text-[16px] cursor-pointer"
                  >
                    close
                  </button>
                </span>
              )}
              {conventionalFilter && (
                <span className="px-5 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full font-label-sm text-label-sm flex items-center gap-2 font-semibold">
                  Conventional
                  <button
                    onClick={() => setConventionalFilter(false)}
                    className="material-symbols-outlined text-[16px] cursor-pointer"
                  >
                    close
                  </button>
                </span>
              )}
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-4">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest font-semibold">
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none font-label-md text-label-md text-on-surface focus:ring-0 cursor-pointer outline-none font-bold"
              >
                <option>Most Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid Layout */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-xl opacity-60">
              <span className="material-symbols-outlined text-[48px] mb-4">search_off</span>
              <p className="font-headline-md">No products match your filter criteria.</p>
              <button
                onClick={resetFilters}
                className="mt-md text-primary font-semibold hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {filteredProducts.map((product, idx) => {
                const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                   idx % 4 === 1 ? 'animation-delay-200' :
                                   idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';
                return (
                  <div
                    key={product.id}
                    className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                  >
                    <div className="card-3d-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col justify-between p-md border border-outline-variant/15 h-full">
                    <div className="card-3d-content">
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-surface-container-lowest">
                        <Link href={`/product/${product.id}`}>
                          <img
                            alt={product.name}
                            className="w-full h-full object-cover card-3d-image cursor-pointer"
                            src={product.image}
                          />
                        </Link>
                        {product.originalPrice && (
                          <div className="absolute top-4 left-4 px-3 py-1 bg-secondary text-white rounded font-label-sm text-label-sm font-semibold card-3d-badge">
                            Sale
                          </div>
                        )}
                        {product.sellerPhone && (
                          <div className={`absolute px-3 py-1 bg-primary text-white rounded-full font-label-sm text-[10px] font-bold shadow-md flex items-center gap-1 card-3d-badge ${
                            product.originalPrice ? 'top-14 left-4' : 'top-4 left-4'
                          }`}>
                            <span className="material-symbols-outlined text-xs">store</span>
                            Local Shop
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
                      {/* Category & Title */}
                      <p className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-widest text-[10px]">
                        {product.category}
                      </p>
                      <Link href={`/product/${product.id}`}>
                        <h4 className="font-headline-md text-on-surface mb-2 font-bold line-clamp-1 hover:text-primary transition-colors cursor-pointer">
                          {product.name}
                        </h4>
                      </Link>
                      <p className="text-body-md text-on-surface-variant line-clamp-2 text-xs mb-4">
                        {product.description}
                      </p>
                    </div>

                    {/* Bottom Pricing & Buy Button */}
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-outline-variant/20 card-3d-content">
                      <div>
                        <p className="text-primary font-bold text-headline-md text-lg">
                          ₹{product.price.toFixed(2)}
                        </p>
                        {product.originalPrice ? (
                          <span className="text-on-surface-variant line-through text-label-sm block mt-0.5">
                            ₹{product.originalPrice.toFixed(2)}
                          </span>
                        ) : (
                          <p className="text-on-surface-variant font-label-sm text-[11px] block mt-0.5">
                            per {product.unit}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          image: product.image,
                          category: product.category,
                          unit: product.unit,
                          sellerPhone: product.sellerPhone,
                          sellerEmail: product.sellerEmail
                        })}
                        className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                        title="Add to cart"
                      >
                        <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                      </button>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default function CategoryDetailsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col bg-background">
        <div className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md shadow-sm dark:bg-surface-container py-4 border-b border-outline-variant/20">
          <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-between">
            <div className="w-[150px] h-[45px] bg-surface-container rounded-lg animate-pulse" />
            <div className="hidden md:block w-72 h-10 bg-surface-container rounded-full animate-pulse" />
            <div className="w-24 h-10 bg-surface-container rounded-full animate-pulse" />
          </div>
        </div>
        <main className="flex-grow max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-center py-xl">
          <div className="text-center space-y-md">
            <span className="material-symbols-outlined text-[48px] text-primary animate-spin">autorenew</span>
            <p className="font-headline-md text-on-surface-variant font-semibold">Loading Catalog...</p>
          </div>
        </main>
        <div className="w-full bg-surface-container-highest py-xl h-40 animate-pulse" />
      </div>
    }>
      <CategoryDetailsContent />
    </Suspense>
  );
}
