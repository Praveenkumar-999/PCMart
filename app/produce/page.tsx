'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { PRODUCTS, Product } from '../../lib/products';

export default function ProduceCategory() {
  const { addToCart, setIsCartOpen, total, cart, productsVersion, toggleFavorite, isFavorite } = useCart();

  // Filters State
  const [organicFilter, setOrganicFilter] = useState(true);
  const [conventionalFilter, setConventionalFilter] = useState(false);
  const [localFilter, setLocalFilter] = useState(false);
  const [priceLimit, setPriceLimit] = useState(500);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('Most Popular');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart Qty Total
  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter products based on active filters
  const filteredProducts = useMemo(() => {
    // Only show items in Produce / Fruits / Salad Greens / Herbs category
    let list = PRODUCTS.filter(p => 
      p.category.toLowerCase().includes('produce') ||
      p.category.toLowerCase().includes('fruits') ||
      p.category.toLowerCase().includes('berries') ||
      p.category.toLowerCase().includes('greens') ||
      p.category.toLowerCase().includes('herbs')
    );

    // Apply Checkbox filters (Organic, Conventional, Locally Grown)
    // If none are checked, show all. If any is checked, filter.
    const hasTypeFilters = organicFilter || conventionalFilter || localFilter;
    if (hasTypeFilters) {
      list = list.filter(p => {
        const isOrg = p.category.toLowerCase().includes('organic') || p.name.toLowerCase().includes('organic');
        const isLoc = p.description.toLowerCase().includes('local') || p.category.toLowerCase().includes('local');
        const isConv = !isOrg; // default to conventional if not organic

        if (organicFilter && isOrg) return true;
        if (localFilter && isLoc) return true;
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

    // Brand Filter Mocking
    if (selectedBrand) {
      list = list.filter(p => 
        p.description.toLowerCase().includes(selectedBrand.toLowerCase()) || 
        p.name.toLowerCase().includes(selectedBrand.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === 'Price: Low to High') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      list.sort((b, a) => a.price - b.price);
    }
    // Most Popular keeps standard list ordering

    return list;
  }, [organicFilter, conventionalFilter, localFilter, priceLimit, selectedBrand, sortBy, searchQuery, productsVersion]);

  const resetFilters = () => {
    setOrganicFilter(false);
    setConventionalFilter(false);
    setLocalFilter(false);
    setPriceLimit(500);
    setSelectedBrand('');
    setSortBy('Most Popular');
    setSearchQuery('');
  };

  // Find Featured tomato card details
  const featuredTomato = PRODUCTS.find(p => p.id === 'cherry-tomatoes');

  // Find standard items to list (filtering out the tomato featured one to create editorial feel)
  const gridItems = filteredProducts.filter(p => p.id !== 'cherry-tomatoes');

  return (
    <>
      <Header />

      {/* Cinematic Hero Header */}
      <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden mb-xl">
        <img
          alt="Fresh organic market stall"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLxtIPgoGDe_6Y6-hbBGqFK4aAQff1T1GrnrbLoe7fJTJyLarEdBkOsjsTK7EA093t54R2zXysRJeDDpLDFevTYxEIpjex6ZqsQHZxPSNr6d-oo4em_hHIsfuZ5WMhcBQliEv2JHduHlx8V3BnwMBVUWU0Eddx3q68hvZsoBm22r4TL7qcgrcr-fJRlbV9LSmoyUX8mfjgdgdSmG0wseYkOARQm-XPCd3bezHJyJr4WS6Qr7_XGPU6zR1V1iDzw-NevTlMrrioXDU"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full flex flex-col items-center text-center">
            <div className="max-w-4xl flex flex-col items-center">
              <h1 className="font-display-lg text-5xl md:text-7xl text-white leading-tight mb-4 font-bold text-center animate-fade-in-up stitch-glow-line pb-2 inline-block">
                Fresh Produce
              </h1>
              <p className="text-white/95 font-body-lg text-lg md:text-2xl max-w-3xl mb-8 text-center leading-relaxed animate-fade-in-up animation-delay-100">
                Sourced directly from local farmers this morning. Experience the pinnacle of seasonal nutrition.
              </p>
              <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-200">
                <span className="px-6 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full font-label-md">
                  {filteredProducts.length} items
                </span>
                <div className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full font-label-md">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  100% Organic certified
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
              <h2 className="font-headline-md text-headline-md text-on-surface stitch-glow-line pb-1 inline-block">Filters</h2>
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
                className="w-full bg-white dark:bg-surface-dim border border-outline-variant rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-[14px]"
                placeholder="Search produce name..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter */}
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
                  <span className="text-label-sm text-outline-variant font-label-sm">
                    {PRODUCTS.filter(p => p.category.includes('Organic') || p.name.includes('Organic')).length}
                  </span>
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
                  <span className="text-label-sm text-outline-variant font-label-sm">
                    {PRODUCTS.filter(p => !p.category.includes('Organic') && !p.name.includes('Organic')).length}
                  </span>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={localFilter}
                      onChange={(e) => setLocalFilter(e.target.checked)}
                      className="w-5 h-5 rounded-full border-outline text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                      Locally Grown
                    </span>
                  </div>
                  <span className="text-label-sm text-outline-variant font-label-sm">
                    {PRODUCTS.filter(p => p.description.includes('local') || p.category.includes('Local')).length}
                  </span>
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="border-t border-outline-variant/30 pt-md">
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

            {/* Brand Filter */}
            <div className="border-t border-outline-variant/30 pt-md pb-md">
              <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-widest mb-4 opacity-60 font-bold">
                Brands
              </h3>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === ''}
                    onChange={() => setSelectedBrand('')}
                    className="w-5 h-5 border-outline text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">
                    All Brands
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === 'Farm'}
                    onChange={() => setSelectedBrand('Farm')}
                    className="w-5 h-5 border-outline text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">
                    FreshFarm
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === 'Orchard'}
                    onChange={() => setSelectedBrand('Orchard')}
                    className="w-5 h-5 border-outline text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface">
                    GreenHarvest
                  </span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Section - Editorial Layout */}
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
              {localFilter && (
                <span className="px-5 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full font-label-sm text-label-sm flex items-center gap-2 font-semibold">
                  Local
                  <button
                    onClick={() => setLocalFilter(false)}
                    className="material-symbols-outlined text-[16px] cursor-pointer"
                  >
                    close
                  </button>
                </span>
              )}
              {selectedBrand && (
                <span className="px-5 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full font-label-sm text-label-sm flex items-center gap-2 font-semibold">
                  Brand: {selectedBrand}
                  <button
                    onClick={() => setSelectedBrand('')}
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

          {/* Fluid Editorial Grid */}
          <div className="editorial-grid">
            {/* FEATURED LARGE CARD 1 (Spans 8 columns) */}
            {featuredTomato && filteredProducts.some(p => p.id === 'cherry-tomatoes') && (
              <div className="col-span-12 lg:col-span-8 group">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl mb-6">
                  <img
                    alt={featuredTomato.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    src={featuredTomato.image}
                  />
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-primary text-white rounded-full font-label-sm text-label-sm shadow-xl">
                    Organic Selection
                  </div>
                  <button
                    onClick={() => toggleFavorite(featuredTomato.id)}
                    className="absolute top-6 right-6 p-3 rounded-full bg-white/90 backdrop-blur-sm text-on-surface-variant hover:text-primary transition-all shadow-lg cursor-pointer z-10 flex items-center justify-center"
                    title={isFavorite(featuredTomato.id) ? "Remove from Favorites" : "Add to Favorites"}
                  >
                    <span className={`material-symbols-outlined ${isFavorite(featuredTomato.id) ? 'material-symbols-filled' : ''}`}>favorite</span>
                  </button>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-display-lg text-[32px] text-on-surface mb-1 font-bold">
                      {featuredTomato.name}
                    </h4>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      {featuredTomato.category} • {featuredTomato.unit}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-primary font-bold text-headline-lg">
                      ₹{featuredTomato.price.toFixed(2)}
                    </p>
                    <p className="text-on-surface-variant font-label-sm text-label-sm">
                      ₹1.40 / 100g
                    </p>
                    <button
                      onClick={() => addToCart({
                        id: featuredTomato.id,
                        name: featuredTomato.name,
                        price: featuredTomato.price,
                        image: featuredTomato.image,
                        category: featuredTomato.category,
                        unit: featuredTomato.unit
                      })}
                      className="mt-4 bg-secondary text-on-secondary px-8 py-3 rounded-full font-label-md shadow-lg hover:scale-105 hover:bg-opacity-95 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Standard grid items */}
            {gridItems.length === 0 ? (
              <div className="col-span-12 text-center py-xl opacity-60">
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
              gridItems.map((product, idx) => {
                // Editorial layout mapping:
                // If it's a specific index, let's make it a Featured Vertical Card (Spans 4 columns, rows 2)
                const isSpecialVertical = product.id === 'purple-broccoli';
                const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                   idx % 4 === 1 ? 'animation-delay-200' :
                                   idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';

                return (
                  <div
                    key={product.id}
                    className={`col-span-12 sm:col-span-6 lg:col-span-4 flex flex-col justify-between card-3d-container animate-float-card ${delayClass} ${
                      isSpecialVertical ? 'lg:row-span-2 mt-xl' : ''
                    }`}
                  >
                    {isSpecialVertical ? (
                      /* FEATURED VERTICAL CARD (Purple Broccoli) */
                      <div className="relative h-full min-h-[500px] overflow-hidden rounded-2xl flex flex-col justify-between card-3d-card group shadow-md">
                        <img
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover card-3d-image"
                          src={product.image}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        
                        <div className="absolute top-4 right-4 z-10 card-3d-badge">
                          <button
                            onClick={() => toggleFavorite(product.id)}
                            className="p-3 rounded-full bg-white/90 text-on-surface-variant hover:text-primary hover:scale-110 active:scale-90 transition-all shadow-lg cursor-pointer flex items-center justify-center"
                            title={isFavorite(product.id) ? "Remove from Favorites" : "Add to Favorites"}
                          >
                            <span className={`material-symbols-outlined ${isFavorite(product.id) ? 'material-symbols-filled' : ''}`}>favorite</span>
                          </button>
                        </div>

                        <div className="mt-auto p-8 relative z-10 text-white card-3d-content">
                          <span className="px-3 py-1 bg-primary text-white rounded-full font-label-sm text-label-sm mb-4 inline-block font-semibold">
                            Heirloom Variety
                          </span>
                          <Link href={`/product/${product.id}`}>
                            <h4 className="font-display-lg text-headline-lg mb-2 font-bold hover:underline cursor-pointer">{product.name}</h4>
                          </Link>
                          <p className="text-white/80 font-body-md mb-6">{product.unit}</p>
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-[32px]">₹{product.price.toFixed(2)}</p>
                            <button
                              onClick={() => addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                                category: product.category,
                                unit: product.unit
                              })}
                              className="bg-white text-primary p-4 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-[24px]">add_shopping_cart</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* STANDARD CARD */
                      <div className="card-3d-card group h-full flex flex-col justify-between p-4 bg-white rounded-3xl border border-outline-variant/15 hover:shadow-lg transition-all duration-300">
                        <div className="card-3d-content">
                          <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-surface-container-low shadow-sm">
                            <Link href={`/product/${product.id}`}>
                              <img
                                alt={product.name}
                                className="w-full h-full object-cover cursor-pointer card-3d-image"
                                src={product.image}
                              />
                            </Link>
                            {product.originalPrice && (
                              <div className="absolute top-4 left-4 px-3 py-1 bg-secondary text-white rounded font-label-sm text-label-sm font-semibold card-3d-badge">
                                Deal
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
                            <h4 className="font-headline-md text-headline-md text-on-surface mb-1 hover:text-primary transition-colors font-bold cursor-pointer line-clamp-1">
                              {product.name}
                            </h4>
                          </Link>
                          <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                            {product.unit}
                          </p>
                        </div>
                        <div className="flex items-center justify-between card-3d-content pt-2 border-t border-outline-variant/20">
                          <div>
                            <p className="text-primary font-bold text-headline-md">
                              ₹{product.price.toFixed(2)}
                            </p>
                            {product.originalPrice ? (
                              <span className="text-on-surface-variant line-through text-label-sm block mt-0.5">
                                ₹{product.originalPrice.toFixed(2)}
                              </span>
                            ) : (
                              <p className="text-on-surface-variant font-label-sm text-label-sm block mt-0.5">
                                ₹{product.price.toFixed(2)} / {product.unit.includes('pack') || product.unit.includes('each') ? 'unit' : 'lb'}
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
                              unit: product.unit
                            })}
                            className="w-12 h-12 bg-secondary hover:bg-opacity-95 text-on-secondary rounded-full flex items-center justify-center hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <span className="material-symbols-outlined">add_shopping_cart</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Pagination */}
          <div className="mt-24 flex items-center justify-between border-t border-outline-variant pt-8">
            <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-md cursor-pointer">
              <span className="material-symbols-outlined">west</span>
              Previous
            </button>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white font-label-md font-bold">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors font-label-md cursor-pointer">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors font-label-md cursor-pointer">
                3
              </button>
              <span className="text-on-surface-variant">...</span>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors font-label-md cursor-pointer">
                12
              </button>
            </div>
            <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label-md cursor-pointer">
              Next
              <span className="material-symbols-outlined">east</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />

      {/* FAB: View Cart (Contextual) */}
      {cart.length > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-8 right-8 bg-secondary text-on-secondary shadow-lg hover:shadow-xl p-4 rounded-full flex items-center gap-3 transition-all duration-300 active:scale-95 group z-50 cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            shopping_basket
          </span>
          <span className="font-label-md pr-2">View Cart (₹{total.toFixed(2)})</span>
          <span className="absolute -top-2 -right-1 bg-primary text-white text-[10px] w-6 h-6 flex items-center justify-center rounded-full border-2 border-white font-bold">
            {cartTotalQty}
          </span>
        </button>
      )}
    </>
  );
}
