'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useCart } from './context/CartContext';
import { PRODUCTS, Product } from '../lib/products';

export default function Home() {
  const { addToCart, setIsCartOpen, total, cart, detectLocation, storeLocation, toggleFavorite, isFavorite } = useCart();

  const [showDeliveryModal, setShowDeliveryModal] = React.useState(false);
  const [zipInput, setZipInput] = React.useState('');
  const [zipResult, setZipResult] = React.useState<string | null>(null);
  const [zipError, setZipError] = React.useState(false);

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = zipInput.trim();
    if (!cleanInput) {
      setZipResult("Please enter a valid city name or ZIP code.");
      setZipError(true);
      return;
    }

    // Simulate checking delivery area
    const isZip = /^\d{5}$/.test(cleanInput);
    if (isZip || cleanInput.length >= 3) {
      setZipResult(`✓ Success! We deliver to "${cleanInput}". Average delivery time: 30-45 minutes. Free delivery over ₹35!`);
      setZipError(false);
    } else {
      setZipResult(`✗ Sorry, we do not currently deliver to "${cleanInput}". Try entering a standard city name or 5-digit ZIP code.`);
      setZipError(true);
    }
  };

  // Get specific products for specials and arrivals
  const specials = PRODUCTS.filter(p => 
    ['organic-hass-avocado', 'organic-strawberries', 'cold-brew-concentrate', 'sourdough-round'].includes(p.id)
  );

  const arrivals = PRODUCTS.filter(p => 
    ['cold-pressed-olive-oil', 'artisan-sea-salt', 'honeycrisp-apples', 'organic-mixed-nuts', 'bunch-carrots-fresh'].includes(p.id)
  );

  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getCategoryLink = (product: Product) => {
    return `/product/${product.id}`;
  };

  return (
    <>
      <Header />

      <main className="flex-grow pt-10">
        {/* Hero Section: Bento/Asymmetric Layout */}
        <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop mb-xl animate-fade-in-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter h-auto lg:h-[600px]">
            {/* Main Feature */}
            <div className="lg:col-span-8 relative rounded-3xl overflow-hidden shadow-md group min-h-[350px]">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Rustic wooden crate overflowing with fresh produce"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYA_qRa52zaU6v7abOLoNja-AEOve55PKk_4YqxTBHqEJhKIN-lzrWl951pjFKnXOAddKBWgdsCiy4bG46pyrpVBrrLzdZJavZNN3pzQR49WPIgv1XH7T_FpA2KckC5bH3tN0hSKn_YOUa29_VaW0zeGYnBf5l0wk0bYWIjgWyWoSvzKg5TTkvuRv5orPc5AWVZ93vL5GwjsleCb5K1yxXj5KTn7cTi8iu_dtpNoOVEbygx6AMtoko8i76tPRlUaOZ70kd3VX3e2Y"
              />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex flex-col justify-center items-center p-lg text-center">
                <span className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-md w-fit mb-4">
                  Fresh This Morning
                </span>
                <h2 className="font-display-lg text-4xl md:text-6xl lg:text-[68px] text-white mb-4 leading-tight font-bold text-center">
                  Vibrant Harvest, Direct to You
                </h2>
                <p className="text-white/95 font-body-lg text-lg md:text-2xl max-w-2xl mb-lg text-center leading-relaxed">
                  Sourced daily from local organic farms. Pure quality for a healthier lifestyle.
                </p>
                <Link
                  href="/produce"
                  className="bg-secondary-container text-on-secondary-container px-10 py-4 rounded-full font-label-md font-bold hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer text-center"
                >
                  Shop Fresh Now
                </Link>
              </div>
            </div>

            {/* Secondary Features */}
            <div className="lg:col-span-4 flex flex-col gap-gutter">
              {/* Feature 1 */}
              <Link href="/category/dairy" className="flex-1 relative rounded-3xl overflow-hidden shadow-md bg-primary/10 group min-h-[200px] cursor-pointer">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="Glass bottle of grass-fed milk pouring"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFyucyVwJPTeEGlt3568jVjN3zWV7Y_gJ9vISMbwioc4F7s1ETrXUBwAH2236ERy0JhTPpzXWZm6Kl8689gAHIwpAItid1JNESDH_do7-VoTOB6dfDX0A01_HLxkZ0ACTyCzLjr52VkjTHNrXWUCi-A-YrB4JMAI9IOwuSk1uV1OLdIywf91UX2vJ5NN-Vw9LYh3jyuS4M7-DlHRS8jAQm0s2T4w9i6XFbgVAxS6oOGdw--9cEK9K8ARRkLGSTyMQx-CrKlEhY7jg"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-md bg-black/45 backdrop-blur-[1px] transition-all duration-300">
                  <h3 className="text-white font-headline-md text-2xl md:text-3xl font-bold text-center">Artisanal Dairy</h3>
                  <p className="text-white/90 font-label-sm text-sm md:text-base mt-2 text-center">Pure, local, and grass-fed</p>
                </div>
              </Link>

              {/* Feature 2 */}
              <Link href="/category/bakery" className="flex-1 relative rounded-3xl overflow-hidden shadow-md bg-secondary/10 group min-h-[200px] cursor-pointer">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="Freshly baked sourdough and croissants"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHg5hbyIJExeJKBFlHbbd6CxQm17Wi4X8mM_s6YnoOyWZdWr3VUYgX0xzAtX7k8suo8rZo_7BbiQ7EkU7fZ14UOYgUzilEYY5ZxMUVTXapXFVDYh3Hg5x5cTiFcsdVchkkDalCKdzy6Aj2ZIr9BWLShQRnRXab8Bf7Tmcfy0dAC6YkBX7i61-lomzpEqt2QXknhMdUHOqGGBOvHu8D3aeGctA33LEH8PpTAfNCLjvPWXYd6wQ9SDFVaf6Bs7kEVmUxqPY3q8IblN8"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-md bg-black/45 backdrop-blur-[1px] transition-all duration-300">
                  <h3 className="text-white font-headline-md text-2xl md:text-3xl font-bold text-center">Daily Bakery</h3>
                  <p className="text-white/90 font-label-sm text-sm md:text-base mt-2 text-center">Baked fresh at 4 AM daily</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop mb-xl">
          <div className="flex items-end justify-between mb-lg">
            <div>
              <span className="text-primary font-label-md tracking-widest uppercase font-semibold">Explore</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface stitch-glow-line pb-1 inline-block">Shop by Category</h2>
            </div>
            <Link
              href="/produce"
              className="text-primary font-label-md flex items-center gap-1 hover:underline hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              View All Aisles{' '}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter">
            <Link href="/produce" className="group text-center animate-fade-in-up animation-delay-100 transition-transform duration-300 hover:scale-105">
              <div className="aspect-square bg-surface-container-low rounded-full overflow-hidden mb-4 p-md transition-all duration-300 group-hover:bg-primary-fixed-dim/20">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  alt="Avocado and lemon produce category"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmH9OK0lrgEQ_SSWoheEv2UibGPd9iw7BL73TYxrIdB1g7fgzZi-4ABKpKeHqoG4UUrJVmjr5OyeEGa_Pe8ueHyf00X_f3UxSPdegtqvga3qtu1dFsMP3yzazBycwiwkXgm2_Qr9qDv1IVWHOsTI0mZ8gcYexsq0SwtgXADbq5kbQN5dREQt7e1X3g8_Z1HJMYJLfYMxKImU_cNmUAhgJegvFMXKoxbo7pPhXgfJjKOCVSjq2qIJqnsK-W-cUyU5A_JYKuwHA1K8Q"
                />
              </div>
              <p className="font-headline-md text-on-surface font-bold">Produce</p>
            </Link>

            <Link href="/category/dairy" className="group text-center animate-fade-in-up animation-delay-200 transition-transform duration-300 hover:scale-105">
              <div className="aspect-square bg-surface-container-low rounded-full overflow-hidden mb-4 p-md transition-all duration-300 group-hover:bg-primary-fixed-dim/20">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  alt="Dairy butter and cream"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7QV8Dft5fSL3hPtzblqZ556h_8kytRyGll7_r8qJI49Mh_8bzS24HqcF0hweMBDnNjqdvYJk-P27AXNkTQpDw6jXyyd95bk3kXKFflGwPoRi15_JxHm1toNGmZV-Zf-0BvN371S3DDG2gZEo2MDDvn3O1T1w86G0zou-MthFZevJ66-W2lOHSKak5A64WciwtqWA-OlkgEhr_PoTQ7JuJ_QzRaAY72M98kB1io9cnpWRJhgZ_8D2BS-3AMlVr6zJEvFMNZ6pdVsE"
                />
              </div>
              <p className="font-headline-md text-on-surface font-bold">Dairy</p>
            </Link>

            <Link href="/category/meat" className="group text-center animate-fade-in-up animation-delay-300 transition-transform duration-300 hover:scale-105">
              <div className="aspect-square bg-surface-container-low rounded-full overflow-hidden mb-4 p-md transition-all duration-300 group-hover:bg-primary-fixed-dim/20">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  alt="Meat ribeye steak"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDan8cRHZ42v034IoCPcicsEbGK4nAJ-HZkj36stbk2NoRCrLT1Nqs0E6LCALunj5g9EpsKONdtCvRSMf_a2woo_cUkoqFt7TNKgHbrjcBFmB81WIRUExJ8I9SuWv2VaXOHzvY0mEouHDWOPD-qxODuKnWL8JMk-O-yC4Ax9OgryrtSjDgNpszTRq09fRXnN8tSc4Eie3MgdFdvqsVXLQ1D6eEAn3krwv8v7CZ0VPsmd_F4CsucnJkk8A_-PyJKP2S8y8w9JcXpg6Y"
                />
              </div>
              <p className="font-headline-md text-on-surface font-bold">Meat</p>
            </Link>

            <Link href="/category/bakery" className="group text-center animate-fade-in-up animation-delay-300 transition-transform duration-300 hover:scale-105">
              <div className="aspect-square bg-surface-container-low rounded-full overflow-hidden mb-4 p-md transition-all duration-300 group-hover:bg-primary-fixed-dim/20">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  alt="Bakery bread and tarts"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAFZ7NRM8H25mJvdhq1RHBdu-Gpi15PiU6W3RimO9xkElCD4c_9Cj2HeG1hJimOcTQhrfSSHEOSq9w-8SjMofb9whjlWJtAOuAlCes48OXS5WKgP1PRbJNdSaASwPgemRXpExZ62cVI8lOZWsTL3L6WFqCDTVdYevhvTbs-EL1AynfObA7fa5Ruwj5zyoKGCh11k586jgP3fPcvMYqIs6xo08S4itBBbpE1ZI1kLswYY2V5q5yr2azRUHeP4QC4oqG326Ndh2TGIE"
                />
              </div>
              <p className="font-headline-md text-on-surface font-bold">Bakery</p>
            </Link>

            <Link href="/category/frozen" className="group text-center animate-fade-in-up animation-delay-500 transition-transform duration-300 hover:scale-105">
              <div className="aspect-square bg-surface-container-low rounded-full overflow-hidden mb-4 p-md transition-all duration-300 group-hover:bg-primary-fixed-dim/20 font-bold">
                <img
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  alt="Frozen category pack"
                  src="https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=800&q=80"
                />
              </div>
              <p className="font-headline-md text-on-surface font-bold">Frozen</p>
            </Link>
          </div>
        </section>

        {/* Weekly Specials */}
        <section className="bg-surface-container-low py-xl">
          <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex items-center justify-between mb-lg">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-secondary text-3xl">sell</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface stitch-glow-line pb-1 inline-block">Weekly Specials</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-gutter">
              {specials.map((product, idx) => {
                const discountPercent = product.originalPrice 
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
                  : 0;
                const delayClass = idx === 0 ? 'animation-delay-100' :
                                   idx === 1 ? 'animation-delay-200' :
                                   idx === 2 ? 'animation-delay-300' : 'animation-delay-500';

                return (
                  <div
                    key={product.id}
                    className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                  >
                    <div className="card-3d-card bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group relative flex flex-col justify-between h-full p-2 border border-outline-variant/10">
                      <div>
                        {/* Sale Badge */}
                        {discountPercent > 0 ? (
                          <div className="absolute top-4 left-4 z-10 card-3d-badge">
                            <span className="bg-secondary text-white font-label-md px-3 py-1 rounded-full text-xs font-bold">
                              -{discountPercent}% Off
                            </span>
                          </div>
                        ) : (
                          product.id === 'organic-hass-avocado' && (
                            <div className="absolute top-4 left-4 z-10 card-3d-badge">
                              <span className="bg-primary text-white font-label-md px-3 py-1 rounded-full text-xs font-bold">
                                Popular
                              </span>
                            </div>
                          )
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

                        {/* Product Image */}
                        <div className="aspect-[4/5] overflow-hidden bg-surface-container-lowest rounded-2xl">
                          <Link href={getCategoryLink(product)}>
                            <img
                              className="w-full h-full object-cover cursor-pointer card-3d-image"
                              alt={product.name}
                              src={product.image}
                            />
                          </Link>
                        </div>

                        {/* Description */}
                        <div className="p-md pb-0 card-3d-content">
                          <p className="font-label-sm text-on-surface-variant mb-1 text-[11px] uppercase tracking-wider">
                            {product.category}
                          </p>
                          <h4 className="font-headline-md mb-2 line-clamp-1 text-on-surface text-base font-bold">
                            {product.name}
                          </h4>
                        </div>
                      </div>

                      {/* Bottom Pricing / Buy */}
                      <div className="p-md pt-0 flex items-center justify-between mt-auto card-3d-content">
                        <div className="flex flex-col">
                          <span className="text-primary font-bold text-headline-md">
                            ₹{product.price.toFixed(2)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-on-surface-variant line-through text-label-sm">
                              ₹{product.originalPrice.toFixed(2)}
                            </span>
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
                          className="w-12 h-12 rounded-2xl bg-primary hover:bg-primary-container text-white flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow"
                          title="Add to cart"
                        >
                          <span className="material-symbols-outlined">add_shopping_cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
          <div className="flex items-center justify-between mb-lg">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface stitch-glow-line pb-1 inline-block">New Arrivals</h2>
              <p className="text-on-surface-variant font-body-md">
                Curated fresh arrivals this week
              </p>
            </div>
          </div>

          <div className="flex gap-gutter overflow-x-auto hide-scrollbar pb-md">
            {arrivals.map((product, idx) => {
              const delayClass = idx === 0 ? 'animation-delay-100' :
                                 idx === 1 ? 'animation-delay-200' :
                                 idx === 2 ? 'animation-delay-300' : 'animation-delay-500';
              return (
                <div
                  key={product.id}
                  className={`flex-shrink-0 w-64 card-3d-container pb-2 animate-float-card ${delayClass}`}
                >
                  <Link
                    href={`/product/${product.id}`}
                    className="card-3d-card group cursor-pointer bg-white rounded-3xl p-md border border-outline-variant/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full"
                  >
                    <div className="card-3d-content">
                      <div className="rounded-2xl overflow-hidden bg-surface-container mb-3 aspect-square relative">
                        <img
                          className="w-full h-full object-cover card-3d-image"
                          alt={product.name}
                          src={product.image}
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                          className={`absolute top-3 right-3 p-1.5 rounded-full bg-white/80 text-on-surface-variant transition-all cursor-pointer hover:text-primary z-10 flex items-center justify-center hover:scale-110 active:scale-90 ${
                            isFavorite(product.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                          }`}
                          title={isFavorite(product.id) ? "Remove from Favorites" : "Add to Favorites"}
                        >
                          <span className={`material-symbols-outlined text-[18px] ${isFavorite(product.id) ? 'material-symbols-filled' : ''}`}>favorite</span>
                        </button>
                      </div>
                      <h5 className="font-label-md text-on-surface line-clamp-1 mb-1 font-bold">{product.name}</h5>
                      <p className="text-on-surface-variant text-[11px] mb-2">{product.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-outline-variant/10 card-3d-content">
                      <div className="flex flex-col">
                        <p className="text-primary font-bold">₹{product.price.toFixed(2)}</p>
                        {product.originalPrice && (
                          <span className="text-on-surface-variant line-through text-xs">
                            ₹{product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            originalPrice: product.originalPrice,
                            image: product.image,
                            category: product.category,
                            unit: product.unit
                          });
                        }}
                        className="material-symbols-outlined text-primary hover:bg-surface-container rounded-full p-2 cursor-pointer border-none bg-transparent hover:scale-110 active:scale-90 transition-transform"
                        title="Add to cart"
                      >
                        add_circle
                      </button>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Promotional Delivery Banner */}
        <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop mb-xl animate-fade-in-up animation-delay-200">
          <div className="relative bg-primary overflow-hidden rounded-[2.5rem] p-8 md:p-12 flex flex-col items-center justify-center gap-lg">
            <div className="z-10 text-white max-w-3xl flex flex-col items-center text-center">
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl mb-6 font-bold text-center leading-tight">
                Speedy Grocery Delivery
              </h2>
              <p className="font-body-lg text-lg md:text-2xl mb-8 text-primary-fixed max-w-2xl text-center leading-relaxed">
                Order now and get your groceries delivered to your door in as little as 60 minutes.
                Efficiency meets freshness.
              </p>
              <div className="flex flex-wrap gap-md justify-center">
                <Link
                  href="/produce"
                  className="bg-white text-primary px-10 py-4 rounded-full font-label-md hover:bg-primary-fixed-dim hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer font-bold shadow-md"
                >
                  Get Started
                </Link>
                <button
                  onClick={() => {
                    setShowDeliveryModal(true);
                    setZipResult(null);
                    setZipInput('');
                  }}
                  className="border border-white/50 text-white px-10 py-4 rounded-full font-label-md hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer font-bold"
                >
                  Check Delivery Area
                </button>
              </div>
            </div>
            <div className="w-full max-w-2xl relative h-64 md:h-80 shrink-0">
              <img
                className="w-full h-full object-contain"
                alt="PCMart delivery vehicle unloading fresh grocery items"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2zt_K-qQbSlcIFmz8cGzfyrB6YqTJZM-NQIxeMPkrW0KoOewO0_wHfIVw_Iz6LvgGYYbiR9WRfz_wJabkOyjmBJhFwm8YbG4Wu5OAdgmMOpjzEbn9o-9icOGubLAKUw0tnA9CwXsfzqz28RPfRNtFDjUxlnnw0OSJR5Kqr95UTBISxw3FNSX1ZLp0A_Q7JPKstUqzRpmOR7GVkHnMhKhKdaf8lXJYEVSEsubV4hKxsO2t_-JiN2yKg10d6dUT7el6OLt77YP4Ywc"
              />
            </div>
            {/* Abstract decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-50 -mr-20 -mt-20 animate-float-blob"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-blob animation-delay-300"></div>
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

      {/* Delivery Area Check Modal */}
      {showDeliveryModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            onClick={() => setShowDeliveryModal(false)}
            className="absolute inset-0 bg-white/80 backdrop-blur-xl transition-all duration-300" 
          />

          {/* Modal Container */}
          <div className="bg-white dark:bg-surface-dim rounded-[2.5rem] p-8 sm:p-12 w-[96%] sm:w-full sm:max-w-2xl shadow-2xl relative z-10 border border-outline-variant/30 space-y-lg text-center">
            <div className="w-18 h-18 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto mb-2">
              <span className="material-symbols-outlined text-[40px] font-bold">local_shipping</span>
            </div>

            <h3 className="font-headline-lg font-bold text-on-surface text-3xl md:text-4xl">
              Check Delivery Area
            </h3>

            <p className="text-on-surface-variant font-body-md text-base md:text-lg leading-relaxed w-full">
              Enter your ZIP code or city to see if PCMart is available in your neighborhood.
            </p>

            <form onSubmit={handleCheckZip} className="space-y-sm w-full">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="e.g. 94107 or San Francisco"
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  className="flex-grow px-5 py-4 bg-surface-container rounded-2xl border border-outline-variant focus:ring-2 focus:ring-primary focus:outline-none text-base text-on-surface font-semibold min-w-0"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-opacity-95 transition-all text-base cursor-pointer sm:shrink-0"
                >
                  Check
                </button>
              </div>
            </form>

            {zipResult && (
              <div className={`p-5 rounded-2xl text-base font-semibold text-left transition-all w-full ${
                zipError ? 'bg-error/10 text-error border border-error/20' : 'bg-primary/10 text-primary border border-primary/20'
              }`}>
                {zipResult}
              </div>
            )}

            <div className="pt-4 border-t border-outline-variant/30 space-y-3 w-full">
              <p className="text-sm md:text-base text-on-surface-variant">
                Or let us detect your current location automatically:
              </p>
              
              <button
                type="button"
                onClick={() => {
                  detectLocation();
                  setZipResult(`Location updated! Active location: ${storeLocation}`);
                  setZipError(false);
                }}
                className="w-full py-4 bg-secondary-container hover:bg-opacity-90 text-on-secondary-container font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">my_location</span>
                Use My Current Location
              </button>
            </div>

            <button
              onClick={() => setShowDeliveryModal(false)}
              className="w-full py-3.5 bg-surface-container-high hover:bg-outline-variant/30 text-on-surface font-bold rounded-2xl transition-all text-base cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Interactive Dashboard Widget (Zajno Explicit Landing Page Animation inspired)
function InteractiveDashboardWidget() {
  const [activeTab, setActiveTab] = React.useState<'orders' | 'carbon' | 'earnings'>('orders');

  return (
    <div className="bg-white/10 dark:bg-surface-container-low/20 backdrop-blur-xl border border-outline-variant/30 rounded-3xl p-6 shadow-2xl w-full max-w-[480px] animate-float-widget explicit-dashboard-glow flex flex-col gap-6 relative overflow-hidden">
      {/* Gloss reflection strip */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />

      {/* Header Tabs */}
      <div className="flex bg-surface-container-highest/40 p-1.5 rounded-2xl border border-outline-variant/20 gap-1 z-10">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold font-label-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'orders'
              ? 'bg-primary text-white shadow-md'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/20'
          }`}
        >
          <span className="material-symbols-outlined text-sm">local_shipping</span>
          Live Fleet
        </button>
        <button
          onClick={() => setActiveTab('carbon')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold font-label-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'carbon'
              ? 'bg-primary text-white shadow-md'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/20'
          }`}
        >
          <span className="material-symbols-outlined text-sm">nature_people</span>
          CO2 Savings
        </button>
        <button
          onClick={() => setActiveTab('earnings')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold font-label-md transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'earnings'
              ? 'bg-primary text-white shadow-md'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/20'
          }`}
        >
          <span className="material-symbols-outlined text-sm">trending_up</span>
          Analytics
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 min-h-[260px] flex flex-col justify-between z-10 text-left">
        {activeTab === 'orders' && (
          <div className="space-y-lg flex flex-col justify-between h-full">
            {/* SVG Live Path Chart */}
            <div className="relative h-32 bg-surface-container-lowest/10 rounded-2xl border border-outline-variant/10 p-3 overflow-hidden flex items-end">
              <span className="absolute top-2 left-3 text-[10px] text-primary font-bold uppercase tracking-wider">Speed Delivery Trend (24h)</span>
              <svg className="w-full h-24 overflow-visible" viewBox="0 0 100 50">
                <path
                  d="M0,45 Q15,40 30,25 T60,20 T90,5 T100,2"
                  fill="none"
                  stroke="url(#cyanGradient)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-draw-line"
                />
                <defs>
                  <linearGradient id="cyanGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00e5ff" />
                    <stop offset="100%" stopColor="#9d4edd" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Live Status Indicators */}
            <div className="space-y-sm">
              <div className="flex items-center justify-between bg-surface-container/30 border border-outline-variant/10 p-3 rounded-xl">
                <div className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse animate-duration-1000 shrink-0" />
                  <span className="text-xs font-bold text-on-surface line-clamp-1">Order #2842 • Out for Delivery</span>
                </div>
                <span className="text-[10px] text-primary font-bold shrink-0">12 mins remaining</span>
              </div>
              <div className="flex items-center justify-between bg-surface-container/30 border border-outline-variant/10 p-3 rounded-xl opacity-75">
                <div className="flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                  <span className="text-xs font-bold text-on-surface line-clamp-1">Order #2841 • Downtown Depot</span>
                </div>
                <span className="text-[10px] text-on-surface-variant shrink-0 font-bold">Completed</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'carbon' && (
          <div className="space-y-lg flex flex-col justify-between h-full">
            <div className="flex items-center gap-6 bg-surface-container-lowest/10 rounded-2xl border border-outline-variant/10 p-4">
              {/* Radial Progress Circle */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="transparent" />
                  <circle cx="48" cy="48" r="38" stroke="#00e5ff" strokeWidth="6" fill="transparent" strokeDasharray="238" strokeDashoffset="48" className="transition-all duration-1000" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-sm font-black text-on-surface">80%</span>
                  <span className="text-[8px] text-on-surface-variant uppercase font-bold">Goal</span>
                </div>
              </div>

              <div className="space-y-xs">
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block">Carbon Offset Stats</span>
                <p className="text-3xl font-black text-primary">34.8 kg</p>
                <p className="text-xs text-on-surface-variant font-medium">CO2 emissions avoided today by routing locally.</p>
              </div>
            </div>

            <div className="p-3 bg-secondary-container/10 border border-secondary/20 rounded-xl flex items-center gap-sm">
              <span className="material-symbols-outlined text-secondary shrink-0">park</span>
              <p className="text-xs text-on-surface-variant font-semibold leading-relaxed">
                Equal to planting <strong className="text-secondary">142 pine trees</strong> around our grocery hubs this week alone!
              </p>
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="space-y-lg flex flex-col justify-between h-full">
            {/* Custom Bar Chart */}
            <div className="h-32 bg-surface-container-lowest/10 rounded-2xl border border-outline-variant/10 p-4 flex items-end justify-between gap-md relative">
              <span className="absolute top-2 left-3 text-[10px] text-primary font-bold uppercase tracking-wider">Weekly Shopkeeper Revenue</span>
              <div className="flex-1 bg-surface-container-highest/30 rounded-t-lg h-[45%] hover:bg-primary transition-colors cursor-pointer relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container border border-outline-variant text-[9px] px-1 rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">₹4.2k</span>
              </div>
              <div className="flex-1 bg-surface-container-highest/30 rounded-t-lg h-[65%] hover:bg-primary transition-colors cursor-pointer relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container border border-outline-variant text-[9px] px-1 rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">₹6.8k</span>
              </div>
              <div className="flex-1 bg-surface-container-highest/30 rounded-t-lg h-[50%] hover:bg-primary transition-colors cursor-pointer relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container border border-outline-variant text-[9px] px-1 rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">₹5.1k</span>
              </div>
              <div className="flex-1 bg-primary rounded-t-lg h-[90%] hover:bg-primary transition-colors cursor-pointer relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container border border-outline-variant text-[9px] px-1 rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">₹9.5k</span>
              </div>
              <div className="flex-1 bg-surface-container-highest/30 rounded-t-lg h-[75%] hover:bg-primary transition-colors cursor-pointer relative group">
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-surface-container border border-outline-variant text-[9px] px-1 rounded font-bold opacity-0 group-hover:opacity-100 transition-opacity">₹7.8k</span>
              </div>
            </div>

            <div className="flex justify-between items-center bg-surface-container/30 border border-outline-variant/10 p-3 rounded-xl">
              <div>
                <span className="text-[10px] text-on-surface-variant font-semibold">Today's Transactions</span>
                <p className="text-xl font-bold text-on-surface">₹34,850.00</p>
              </div>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-xs">
                <span className="material-symbols-outlined text-xs">arrow_upward</span>
                +18.4%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

