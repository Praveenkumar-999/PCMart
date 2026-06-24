'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../../lib/products';

export default function AvocadoDetail() {
  const { addToCart, setIsCartOpen, total, cart, toggleFavorite, isFavorite } = useCart();

  // Find product details
  const product = PRODUCTS.find(p => p.id === 'organic-hass-avocado')!;

  // Images list for gallery
  const images = [
    product.image,
    "https://lh3.googleusercontent.com/aida-public/AB6AXuARpI0tsaDLxmeJ2Q9BfqUvkboCLNzVyPGu8ismpXTW2XHlJydqtwnWOTHC8RFEzQMb_IEgx0_hBkTmpK1DWlNwnlaVckI4QPm9O3VtG2FJu9xWoXe7gup_RjENUvYtRKpYfnafK39NhRwwgRIf-g_YetOQDJbmIiYuil_vTqLJMbL_onja5d_fWK94csZ8YTg7rtCBLfHzhFqGkuRF_I5z_Fi7t6xIdD8quNmWbEPUjGMi4U2fG7hlas9C721e89UPy76QhKegI7g",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDGbRk9FRKMgpSZHii2UDWZXlZcy0u1GRcTAvIZq2_12UJjFt5XxnWFlywSAVE04O2cFF8bAE3gLrXxesTp331tmZ_SlaCYIt203PgvtIUkM8nG9IQyAID5vC7ozyQ_iLpuh9Nyqv013z_fH7CTADDoueQrClrI7qsCYdn65FOP7M1mWGgzddmfMS06q44sUbJZPqtILLC6GThAQD9MEJarpf35BIsBsygC_K6BvkhTpwMd7NPr3X2m2e8Fb1j7kzy2ZaDplcZgrH0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCo60apFOGx3HgNYd24J0_HX8Sd7JvfV5hGfrJqdFLfWT56_j-TH96b58iNvKOihuwMm3drGFsCwuIDn5f8aPqqHjWlLApqHSqpsS3K3BXKDQrku03Vehttvz0jY2Eb3EssjIqtOFTj_eHvHWZ7MG731goHhQWtaaViDhiF_ikDTk2U9aTBiVQ-vLlKfOZ4P13t7LQkMYo6pOwlNYyLyNXrVhqHAgGf3CRQyBYGNh9nr6jCrt29aqcJ0Dy-OguPzQPnqCCv-igvvRU"
  ];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedNote, setAddedNote] = useState(false);

  // Cart Qty Total
  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Recipe Related Items
  const recipeItems = PRODUCTS.filter(p => 
    ['vine-ripened-tomatoes', 'red-onions', 'fresh-limes', 'fresh-cilantro'].includes(p.id)
  );

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      unit: product.unit
    }, quantity);

    setAddedNote(true);
    setTimeout(() => {
      setAddedNote(false);
    }, 2500);
  };

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-md text-on-surface-variant font-label-md">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link href="/produce" className="hover:text-primary">
            Produce
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface-variant font-medium">Fresh Fruits</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">{product.name}</span>
        </nav>

        {/* Product Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-xl">
          {/* Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-base">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-white shadow-md border border-outline-variant/10">
              <img
                className="w-full h-full object-cover transition-all"
                alt={product.name}
                src={activeImage}
              />
              <div className="absolute top-4 left-4 bg-primary text-white font-bold px-3 py-1 rounded-full text-label-sm uppercase tracking-wider">
                Organic
              </div>
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/95 text-on-surface-variant hover:text-primary transition-all shadow-lg cursor-pointer flex items-center justify-center hover:scale-110 active:scale-90 z-10"
                title={isFavorite(product.id) ? "Remove from Favorites" : "Add to Favorites"}
              >
                <span className={`material-symbols-outlined text-[22px] ${isFavorite(product.id) ? 'material-symbols-filled' : ''}`}>
                  favorite
                </span>
              </button>
            </div>
            <div className="flex gap-4">
              {images.map((imgUrl, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-24 h-24 rounded-lg overflow-hidden shadow-sm cursor-pointer transition-all border-2 ${
                    activeImage === imgUrl ? 'border-primary scale-105' : 'border-transparent hover:border-primary-fixed'
                  }`}
                >
                  <img
                    className="w-full h-full object-cover"
                    alt={`avocado-thumbnail-${i}`}
                    src={imgUrl}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Purchase Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-headline-lg text-4xl mb-xs font-bold text-on-surface stitch-glow-line pb-1 inline-block">{product.name}</h2>
              <p className="text-on-surface-variant font-label-md mb-md">{product.category} • Ripe &amp; Ready to Eat</p>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-lg">
                <div className="flex text-secondary-container">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                </div>
                <span className="font-bold text-[14px]">4.8</span>
                <span className="text-on-surface-variant text-label-md">(1,248 reviews)</span>
              </div>

              <div className="flex flex-col mb-lg border-t border-outline-variant/20 pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-primary font-bold text-4xl">₹{product.price.toFixed(2)}</span>
                  <span className="text-on-surface-variant text-body-md">/ {product.unit}</span>
                </div>
                {product.originalPrice && (
                  <span className="text-on-surface-variant line-through text-lg mt-1 block">
                    Original Price: ₹{product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Quantity Box */}
              <div className="flex flex-col gap-md p-md bg-surface-container-low rounded-xl mb-lg border border-outline-variant/20">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-on-surface-variant font-semibold">Quantity</span>
                    <div className="flex items-center gap-4 mt-2 bg-white rounded-full border border-outline-variant p-1 w-fit shadow-sm">
                      <button
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-primary cursor-pointer"
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      >
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <span className="font-bold min-w-[20px] text-center text-on-surface">
                        {quantity}
                      </span>
                      <button
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-primary cursor-pointer"
                        onClick={() => setQuantity(prev => prev + 1)}
                      >
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-label-sm text-on-surface-variant">Estimated Delivery</span>
                    <span className="font-bold text-primary">In 30-45 mins</span>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`w-full font-bold py-4 rounded-full text-body-lg flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer ${
                    addedNote ? 'bg-primary text-white' : 'bg-secondary text-on-secondary hover:bg-opacity-95'
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {addedNote ? 'check_circle' : 'shopping_basket'}
                  </span>
                  {addedNote ? 'Added to Cart' : 'Add to Cart'}
                </button>

                <button className="w-full border-2 border-primary text-primary font-bold py-3 rounded-full text-body-md flex items-center justify-center gap-2 hover:bg-primary-fixed-dim/10 transition-colors cursor-pointer">
                  <span className="material-symbols-outlined">list</span>
                  Add to Weekly List
                </button>
              </div>
            </div>

            {/* Organic Badges */}
            <div className="flex flex-col gap-base border-t border-outline-variant/30 pt-lg space-y-2">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-full bg-primary-fixed-dim/20 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    eco
                  </span>
                </div>
                <div>
                  <p className="font-bold text-[14px]">100% Certified Organic</p>
                  <p className="text-label-sm text-on-surface-variant text-[12px]">
                    Sourced from sustainable family-owned organic farms.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-full bg-primary-fixed-dim/20 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
                <div>
                  <p className="font-bold text-[14px]">Freshness Guarantee</p>
                  <p className="text-label-sm text-on-surface-variant text-[12px]">
                    Not fresh? Instant refund through the application.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Details Section */}
        <section className="bento-grid mb-xl">
          {/* Health Benefits */}
          <div className="col-span-12 md:col-span-8 bg-white dark:bg-surface-container-low p-lg rounded-2xl shadow-sm border border-outline-variant/10">
            <h3 className="font-headline-md text-headline-md mb-md text-primary font-bold stitch-glow-line pb-1 inline-block">Health &amp; Nutrition</h3>
            <p className="text-body-lg mb-lg leading-relaxed text-on-surface-variant">
              The Hass Avocado is more than just a culinary delight; it's a nutrient-dense powerhouse. Rich in heart-healthy monounsaturated fats, it helps maintain healthy cholesterol levels. Each serving provides a significant amount of Vitamin K, Folate, and Vitamin C, supporting bone health and immune function.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-base">
              <div className="bg-surface-container-low p-md rounded-lg text-center border border-outline-variant/10">
                <span className="block text-primary font-bold text-headline-md">20+</span>
                <span className="text-label-sm uppercase tracking-tighter text-on-surface-variant text-[11px] font-semibold">
                  Vitamins
                </span>
              </div>
              <div className="bg-surface-container-low p-md rounded-lg text-center border border-outline-variant/10">
                <span className="block text-primary font-bold text-headline-md">High</span>
                <span className="text-label-sm uppercase tracking-tighter text-on-surface-variant text-[11px] font-semibold">
                  Fiber
                </span>
              </div>
              <div className="bg-surface-container-low p-md rounded-lg text-center border border-outline-variant/10">
                <span className="block text-primary font-bold text-headline-md">0mg</span>
                <span className="text-label-sm uppercase tracking-tighter text-on-surface-variant text-[11px] font-semibold">
                  Cholesterol
                </span>
              </div>
              <div className="bg-surface-container-low p-md rounded-lg text-center border border-outline-variant/10">
                <span className="block text-primary font-bold text-headline-md">Low</span>
                <span className="text-label-sm uppercase tracking-tighter text-on-surface-variant text-[11px] font-semibold">
                  Sugar
                </span>
              </div>
            </div>
          </div>

          {/* Nutritional Table */}
          <div className="col-span-12 md:col-span-4 bg-surface-container p-lg rounded-2xl border border-outline-variant/20">
            <h4 className="font-headline-md text-headline-md mb-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">Nutrition Facts</h4>
            <div className="flex flex-col border-t-4 border-on-surface pt-base">
              <p className="text-label-md font-bold text-on-surface">Serving size: 1/3 avocado (50g)</p>
              <div className="border-t-2 border-outline-variant my-2"></div>
              <div className="flex justify-between items-center py-1">
                <span className="font-bold text-on-surface">Calories</span>
                <span className="font-bold text-headline-md text-on-surface">{product.nutritionalInfo?.calories}</span>
              </div>
              <div className="border-t-4 border-on-surface my-2"></div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Total Fat</strong> 8g
                </span>
                <span className="font-bold">10%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant pl-4 text-[14px] text-on-surface-variant">
                <span>Saturated Fat 1g</span>
                <span className="font-bold">5%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Sodium</strong> 0mg
                </span>
                <span className="font-bold">0%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Total Carb.</strong> 4g
                </span>
                <span className="font-bold">1%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant pl-4 text-[14px] text-on-surface-variant">
                <span>Dietary Fiber 3g</span>
                <span className="font-bold">11%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-on-surface text-[14px]">
                <span>
                  <strong>Protein</strong> 1g
                </span>
                <span></span>
              </div>
              <p className="text-label-sm mt-md leading-tight text-on-surface-variant text-[11px]">
                * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet.
              </p>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="mb-xl border-t border-outline-variant/20 pt-lg">
          <div className="flex justify-between items-end mb-lg">
            <div>
              <h3 className="font-headline-md text-headline-md mb-xs font-bold text-on-surface stitch-glow-line pb-1 inline-block">Customer Reviews</h3>
              <div className="flex items-center gap-2">
                <div className="flex text-secondary-container">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                </div>
                <span className="font-bold text-[14px]">4.8</span>
                <span className="text-on-surface-variant text-label-md">(1,248 reviews)</span>
              </div>
            </div>
            <button className="text-primary font-bold flex items-center gap-1 hover:underline cursor-pointer">
              Write a Review <span className="material-symbols-outlined text-[16px]">edit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {product.reviews?.map((review, i) => (
              <div key={i} className="p-md bg-white dark:bg-surface-container-low rounded-xl shadow-sm border border-surface-container-high">
                <div className="flex justify-between mb-base">
                  <span className="font-bold text-on-surface">{review.author}</span>
                  <span className="text-label-sm text-on-surface-variant">{review.time}</span>
                </div>
                <div className="flex text-secondary-container mb-base">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <span
                      key={starIdx}
                      className="material-symbols-outlined text-[18px] text-secondary"
                      style={{ fontVariationSettings: starIdx < review.rating ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-body-md text-on-surface-variant italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Complete the Recipe */}
        <section className="border-t border-outline-variant/20 pt-lg">
          <h3 className="font-headline-md text-headline-md mb-lg font-bold text-on-surface stitch-glow-line pb-1 inline-block">Complete the Recipe: Guacamole</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
            {recipeItems.map((item, idx) => {
              const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                 idx % 4 === 1 ? 'animation-delay-200' :
                                 idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';
              return (
                <div
                  key={item.id}
                  className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                >
                  <div
                    className="card-3d-card cursor-pointer transition-all duration-300 bg-white dark:bg-surface-container-low rounded-xl overflow-hidden shadow-sm border border-outline-variant/10 flex flex-col justify-between h-full p-2"
                  >
                  <div className="card-3d-content">
                    <div className="aspect-square overflow-hidden bg-surface-container-low rounded-lg mb-2">
                      <img
                        className="w-full h-full object-cover card-3d-image"
                        alt={item.name}
                        src={item.image}
                      />
                    </div>
                    <div className="p-sm pb-0">
                      <span className="text-[11px] text-primary font-bold uppercase mb-1 block">Organic</span>
                      <h4 className="font-bold text-on-surface mb-1 text-[15px] line-clamp-1">{item.name}</h4>
                      <p className="text-on-surface-variant text-[12px] mb-2">{item.unit}</p>
                    </div>
                  </div>
                  <div className="p-sm pt-0 flex items-center justify-between mt-auto card-3d-content">
                    <div className="flex flex-col">
                      <span className="text-primary font-bold text-body-lg">${item.price.toFixed(2)}</span>
                      {item.originalPrice && (
                        <span className="text-on-surface-variant line-through text-[11px]">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        originalPrice: item.originalPrice,
                        image: item.image,
                        category: item.category,
                        unit: item.unit
                      })}
                      className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                  </div>
                </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      {/* FAB: View Cart */}
      {cart.length > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-8 right-8 bg-secondary text-on-secondary shadow-lg hover:shadow-xl p-4 rounded-full flex items-center gap-3 transition-all duration-300 active:scale-95 group z-50 cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            shopping_basket
          </span>
          <span className="font-label-md pr-2">View Cart (${total.toFixed(2)})</span>
          <span className="absolute -top-2 -right-1 bg-primary text-white text-[10px] w-6 h-6 flex items-center justify-center rounded-full border-2 border-white font-bold">
            {cartTotalQty}
          </span>
        </button>
      )}
    </>
  );
}
