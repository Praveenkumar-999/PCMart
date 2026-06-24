'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { useCart } from '../../context/CartContext';
import { PRODUCTS, Product } from '../../../lib/products';

interface ProductMetadata {
  healthBenefits: string;
  highlights: { value: string; label: string }[];
  nutritionalInfo: {
    calories: number;
    totalFat: string;
    saturatedFat: string;
    sodium: string;
    totalCarb: string;
    fiber: string;
    protein: string;
  };
  reviews: {
    author: string;
    time: string;
    rating: number;
    text: string;
  }[];
  images: string[];
}

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, setIsCartOpen, total, cart, toggleFavorite, isFavorite } = useCart();

  const productId = params.id as string;

  // Find the product details
  const product = useMemo(() => {
    return PRODUCTS.find(p => p.id === productId);
  }, [productId]);

  // Generate dynamic metadata for health, nutrition, and reviews based on product details
  const metadata = useMemo<ProductMetadata | null>(() => {
    if (!product) return null;

    // If it's the organic Hass Avocado, return its preset metadata
    if (product.id === 'organic-hass-avocado') {
      return {
        healthBenefits: product.description,
        highlights: [
          { value: '20+', label: 'Vitamins' },
          { value: 'High', label: 'Fiber' },
          { value: '0mg', label: 'Cholesterol' },
          { value: 'Low', label: 'Sugar' }
        ],
        nutritionalInfo: product.nutritionalInfo || {
          calories: 80,
          totalFat: "8g (10% DV)",
          saturatedFat: "1g (5% DV)",
          sodium: "0mg (0% DV)",
          totalCarb: "4g (1% DV)",
          fiber: "3g (11% DV)",
          protein: "1g"
        },
        reviews: product.reviews || [],
        images: [
          product.image,
          "https://lh3.googleusercontent.com/aida-public/AB6AXuARpI0tsaDLxmeJ2Q9BfqUvkboCLNzVyPGu8ismpXTW2XHlJydqtwnWOTHC8RFEzQMb_IEgx0_hBkTmpK1DWlNwnlaVckI4QPm9O3VtG2FJu9xWoXe7gup_RjENUvYtRKpYfnafK39NhRwwgRIf-g_YetOQDJbmIiYuil_vTqLJMbL_onja5d_fWK94csZ8YTg7rtCBLfHzhFqGkuRF_I5z_Fi7t6xIdD8quNmWbEPUjGMi4U2fG7hlas9C721e89UPy76QhKegI7g",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDGbRk9FRKMgpSZHii2UDWZXlZcy0u1GRcTAvIZq2_12UJjFt5XxnWFlywSAVE04O2cFF8bAE3gLrXxesTp331tmZ_SlaCYIt203PgvtIUkM8nG9IQyAID5vC7ozyQ_iLpuh9Nyqv013z_fH7CTADDoueQrClrI7qsCYdn65FOP7M1mWGgzddmfMS06q44sUbJZPqtILLC6GThAQD9MEJarpf35BIsBsygC_K6BvkhTpwMd7NPr3X2m2e8Fb1j7kzy2ZaDplcZgrH0"
        ]
      };
    }

    // Otherwise, generate realistic metadata based on categories
    const cat = product.category.toLowerCase();
    const name = product.name.toLowerCase();

    let healthBenefits = `The premium ${product.name} is selected for its high quality and wholesome taste. Sourced carefully to preserve freshness, it fits perfectly into a balanced lifestyle, providing natural energy and nourishment.`;
    let highlights = [
      { value: 'Premium', label: 'Selection' },
      { value: '100%', label: 'Freshness' },
      { value: 'Natural', label: 'Taste' },
      { value: 'Pure', label: 'Quality' }
    ];
    let nutritionalInfo = {
      calories: 120,
      totalFat: "3g (4% DV)",
      saturatedFat: "0.5g (3% DV)",
      sodium: "65mg (3% DV)",
      totalCarb: "22g (8% DV)",
      fiber: "2g (7% DV)",
      protein: "3g"
    };
    let reviews = [
      {
        author: "Priya S.",
        time: "3 days ago",
        rating: 5,
        text: `Absolutely outstanding quality. The ${product.name} arrived fresh, clean, and perfectly packaged. PCMart delivers great organic goods.`
      },
      {
        author: "Vikram K.",
        time: "1 week ago",
        rating: 4,
        text: `Very satisfied with this purchase. Good size, excellent flavor, and reliable pricing compared to local retail grocery chains.`
      }
    ];

    if (cat.includes('produce') || cat.includes('fruit') || cat.includes('vegetable') || cat.includes('berries') || cat.includes('greens') || cat.includes('herbs') || cat.includes('citrus')) {
      healthBenefits = `Our organic ${product.name} is a nutrient-dense powerhouse. Naturally packed with essential vitamins, key antioxidants, and dietary fibers, it supports cardiorespiratory function, aids digestive balance, and boosts immune response.`;
      highlights = [
        { value: 'Vitamins', label: 'Rich' },
        { value: 'High', label: 'Fiber' },
        { value: '0mg', label: 'Cholesterol' },
        { value: 'Low', label: 'Sugar' }
      ];
      nutritionalInfo = {
        calories: name.includes('banana') ? 105 : name.includes('potato') ? 110 : name.includes('apple') ? 95 : 45,
        totalFat: "0.2g (0% DV)",
        saturatedFat: "0g (0% DV)",
        sodium: "5mg (0% DV)",
        totalCarb: name.includes('banana') ? "27g (10% DV)" : name.includes('potato') ? "26g (9% DV)" : "12g (4% DV)",
        fiber: name.includes('apple') ? "4.4g (16% DV)" : "2.5g (9% DV)",
        protein: "1g"
      };
    } else if (cat.includes('dairy') || cat.includes('cheese') || cat.includes('yogurt')) {
      healthBenefits = `This local grass-fed ${product.name} is a rich source of calcium, healthy fats, and high-quality protein. It plays a critical role in supporting strong bones, maintaining healthy teeth, and boosting daily protein intake.`;
      highlights = [
        { value: 'Calcium', label: 'High' },
        { value: 'Grass-Fed', label: '100%' },
        { value: 'Protein', label: 'Rich' },
        { value: 'Vitamins', label: 'D & B12' }
      ];
      nutritionalInfo = {
        calories: name.includes('butter') ? 100 : name.includes('cheese') ? 110 : 150,
        totalFat: name.includes('butter') ? "11g (14% DV)" : name.includes('cheese') ? "9g (12% DV)" : "8g (10% DV)",
        saturatedFat: name.includes('butter') ? "7g (35% DV)" : name.includes('cheese') ? "6g (30% DV)" : "5g (25% DV)",
        sodium: name.includes('butter') ? "90mg (4% DV)" : name.includes('cheese') ? "180mg (8% DV)" : "120mg (5% DV)",
        totalCarb: name.includes('yogurt') ? "12g (4% DV)" : "1g (0% DV)",
        fiber: "0g (0% DV)",
        protein: name.includes('cheese') ? "7g" : name.includes('milk') ? "8g" : "1g"
      };
    } else if (cat.includes('meat') || cat.includes('seafood') || cat.includes('poultry') || cat.includes('fish') || cat.includes('lamb') || cat.includes('pork') || cat.includes('beef')) {
      healthBenefits = `Sourced from local sustainable farms, this premium ${product.name} is packed with complete, high-quality proteins. Loaded with natural iron, zinc, and energy-releasing B vitamins, it supports lean muscle preservation and tissue health.`;
      highlights = [
        { value: 'Protein', label: 'Complete' },
        { value: 'Iron', label: 'Rich' },
        { value: 'Natural', label: 'Lean' },
        { value: 'B12', label: 'Essential' }
      ];
      nutritionalInfo = {
        calories: name.includes('beef') || name.includes('lamb') ? 250 : name.includes('chicken') ? 140 : 200,
        totalFat: name.includes('beef') ? "17g (22% DV)" : name.includes('chicken') ? "3g (4% DV)" : "11g (14% DV)",
        saturatedFat: name.includes('beef') ? "6g (30% DV)" : name.includes('chicken') ? "1g (5% DV)" : "2.5g (13% DV)",
        sodium: "75mg (3% DV)",
        totalCarb: "0g (0% DV)",
        fiber: "0g (0% DV)",
        protein: name.includes('chicken') ? "26g" : "22g"
      };
    } else if (cat.includes('bakery') || cat.includes('bread') || cat.includes('pastry') || cat.includes('croissant') || cat.includes('muffin') || cat.includes('rolls')) {
      healthBenefits = `Baked fresh daily at 4 AM, this artisanal ${product.name} provides clean, slow-release energy. Free from synthetic chemicals and artificial preservatives, it offers a soft texture and delicious, traditional taste.`;
      highlights = [
        { value: 'Daily', label: 'Baked' },
        { value: 'Organic', label: 'Grains' },
        { value: 'Zero', label: 'Preservatives' },
        { value: 'Traditional', label: 'Recipe' }
      ];
      nutritionalInfo = {
        calories: name.includes('croissant') || name.includes('cinnamon') ? 280 : 140,
        totalFat: name.includes('croissant') ? "15g (19% DV)" : "1.5g (2% DV)",
        saturatedFat: name.includes('croissant') ? "9g (45% DV)" : "0.3g (2% DV)",
        sodium: "240mg (10% DV)",
        totalCarb: "28g (10% DV)",
        fiber: "2g (8% DV)",
        protein: "4g"
      };
    } else if (cat.includes('frozen')) {
      healthBenefits = `Our frozen ${product.name} is quick-frozen immediately after harvest to seal in all active vitamins and trace minerals. Extremely convenient to use, it has zero added preservatives, keeping your food pure and healthy.`;
      highlights = [
        { value: 'Freshness', label: 'Locked' },
        { value: 'Convenient', label: 'Storage' },
        { value: 'Vitamins', label: 'Preserved' },
        { value: 'Organic', label: 'Pure' }
      ];
      nutritionalInfo = {
        calories: name.includes('ice cream') ? 220 : name.includes('waffles') ? 190 : 70,
        totalFat: name.includes('ice cream') ? "12g (15% DV)" : "6g (8% DV)",
        saturatedFat: name.includes('ice cream') ? "7g (35% DV)" : "2.5g (13% DV)",
        sodium: "80mg (3% DV)",
        totalCarb: "18g (7% DV)",
        fiber: "2g (8% DV)",
        protein: "2g"
      };
    }

    return {
      healthBenefits,
      highlights,
      nutritionalInfo,
      reviews,
      images: [product.image]
    };
  }, [product]);

  const [quantity, setQuantity] = useState(1);
  const [addedNote, setAddedNote] = useState(false);
  const [activeImage, setActiveImage] = useState('');

  // Sync active image when metadata is generated
  React.useEffect(() => {
    if (metadata && metadata.images.length > 0) {
      setActiveImage(metadata.images[0]);
    }
  }, [metadata]);

  // Related products from the same primary category
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const mainCategory = product.category.split('•').pop()?.trim().toLowerCase() || '';
    return PRODUCTS.filter(p => 
      p.id !== product.id && 
      p.category.toLowerCase().includes(mainCategory)
    ).slice(0, 4);
  }, [product]);

  if (!product || !metadata) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-on-surface">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center p-xl">
          <span className="material-symbols-outlined text-error text-[72px] mb-4">error</span>
          <h2 className="font-display-lg text-3xl font-bold mb-md">Product Not Found</h2>
          <p className="text-on-surface-variant mb-xl text-center max-w-md">
            The product you are trying to view does not exist or has been removed from our catalog.
          </p>
          <Link href="/" className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-md hover:scale-105 active:scale-95 transition-all">
            Back to Marketplace
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      unit: product.unit,
      sellerPhone: product.sellerPhone,
      sellerEmail: product.sellerEmail
    }, quantity);

    setAddedNote(true);
    setTimeout(() => {
      setAddedNote(false);
    }, 2500);
  };

  const getCategoryPath = () => {
    const cat = product.category.toLowerCase();
    if (cat.includes('produce')) return { label: 'Produce', url: '/produce' };
    if (cat.includes('pantry')) return { label: 'Pantry', url: '/pantry' };
    if (cat.includes('dairy')) return { label: 'Dairy', url: '/category/dairy' };
    if (cat.includes('meat') || cat.includes('seafood')) return { label: 'Meat & Seafood', url: '/category/meat' };
    if (cat.includes('bakery')) return { label: 'Bakery', url: '/category/bakery' };
    if (cat.includes('frozen')) return { label: 'Frozen', url: '/category/frozen' };
    return { label: 'Marketplace', url: '/' };
  };

  const catPath = getCategoryPath();

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg flex-grow">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-md text-on-surface-variant font-label-md">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link href={catPath.url} className="hover:text-primary">
            {catPath.label}
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold line-clamp-1">{product.name}</span>
        </nav>

        {/* Product Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-xl">
          {/* Image Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-base">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white dark:bg-surface-container-low shadow-md border border-outline-variant/10 group">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt={product.name}
                src={activeImage || product.image}
              />
              {product.category.toLowerCase().includes('organic') && (
                <div className="absolute top-4 left-4 bg-primary text-white font-bold px-4 py-1.5 rounded-full text-label-sm uppercase tracking-wider shadow-md">
                  Organic
                </div>
              )}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 text-on-surface-variant hover:text-primary transition-all shadow-lg cursor-pointer flex items-center justify-center hover:scale-110 active:scale-90 z-10"
                title={isFavorite(product.id) ? "Remove from Favorites" : "Add to Favorites"}
              >
                <span className={`material-symbols-outlined text-[22px] ${isFavorite(product.id) ? 'material-symbols-filled' : ''}`}>
                  favorite
                </span>
              </button>
            </div>
            
            {/* Multiple thumbnails if present */}
            {metadata.images.length > 1 && (
              <div className="flex gap-4">
                {metadata.images.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-24 h-24 rounded-2xl overflow-hidden shadow-sm cursor-pointer transition-all border-2 ${
                      activeImage === imgUrl ? 'border-primary scale-105' : 'border-transparent hover:border-primary-fixed'
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover"
                      alt={`${product.id}-thumbnail-${i}`}
                      src={imgUrl}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Purchase Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-headline-lg text-4xl mb-xs font-bold text-on-surface stitch-glow-line pb-1 inline-block">
                {product.name}
              </h2>
              <p className="text-on-surface-variant font-label-md mb-md uppercase tracking-wider text-xs font-semibold">
                {product.category}
              </p>
              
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
              <div className="flex flex-col gap-md p-md bg-surface-container-low rounded-[2rem] mb-lg border border-outline-variant/20">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-md text-on-surface-variant font-semibold">Quantity</span>
                    <div className="flex items-center gap-4 mt-2 bg-white dark:bg-surface-dim rounded-full border border-outline-variant p-1 w-fit shadow-sm">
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
                  <p className="font-bold text-[14px]">100% Certified Organic &amp; Fresh</p>
                  <p className="text-label-sm text-on-surface-variant text-[12px]">
                    Sourced sustainably from certified local growers.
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
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-xl">
          {/* Health Benefits */}
          <div className="lg:col-span-8 bg-white dark:bg-surface-container-low p-lg rounded-3xl shadow-sm border border-outline-variant/10">
            <h3 className="font-headline-md text-headline-md mb-md text-primary font-bold stitch-glow-line pb-1 inline-block">
              Health &amp; Nutrition
            </h3>
            <p className="text-body-lg mb-lg leading-relaxed text-on-surface-variant">
              {metadata.healthBenefits}
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-base">
              {metadata.highlights.map((h, i) => (
                <div key={i} className="bg-surface-container-low dark:bg-surface-dim p-md rounded-2xl text-center border border-outline-variant/10">
                  <span className="block text-primary font-bold text-headline-md">{h.value}</span>
                  <span className="text-label-sm uppercase tracking-tighter text-on-surface-variant text-[11px] font-semibold">
                    {h.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Nutritional Table */}
          <div className="lg:col-span-4 bg-surface-container-low p-lg rounded-3xl border border-outline-variant/20">
            <h4 className="font-headline-md text-headline-md mb-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">
              Nutrition Facts
            </h4>
            <div className="flex flex-col border-t-4 border-on-surface pt-base">
              <p className="text-label-md font-bold text-on-surface">Serving size: 100g</p>
              <div className="border-t-2 border-outline-variant my-2"></div>
              <div className="flex justify-between items-center py-1">
                <span className="font-bold text-on-surface">Calories</span>
                <span className="font-bold text-headline-md text-on-surface">{metadata.nutritionalInfo.calories}</span>
              </div>
              <div className="border-t-4 border-on-surface my-2"></div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Total Fat</strong> {metadata.nutritionalInfo.totalFat.split(' ')[0]}
                </span>
                <span className="font-bold">{metadata.nutritionalInfo.totalFat.match(/\(([^)]+)\)/)?.[1] || '0%'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant pl-4 text-[14px] text-on-surface-variant">
                <span>Saturated Fat {metadata.nutritionalInfo.saturatedFat.split(' ')[0]}</span>
                <span className="font-bold">{metadata.nutritionalInfo.saturatedFat.match(/\(([^)]+)\)/)?.[1] || '0%'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Sodium</strong> {metadata.nutritionalInfo.sodium.split(' ')[0]}
                </span>
                <span className="font-bold">{metadata.nutritionalInfo.sodium.match(/\(([^)]+)\)/)?.[1] || '0%'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant text-[14px]">
                <span>
                  <strong>Total Carb.</strong> {metadata.nutritionalInfo.totalCarb.split(' ')[0]}
                </span>
                <span className="font-bold">{metadata.nutritionalInfo.totalCarb.match(/\(([^)]+)\)/)?.[1] || '0%'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant pl-4 text-[14px] text-on-surface-variant">
                <span>Dietary Fiber {metadata.nutritionalInfo.fiber.split(' ')[0]}</span>
                <span className="font-bold">{metadata.nutritionalInfo.fiber.match(/\(([^)]+)\)/)?.[1] || '0%'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-on-surface text-[14px]">
                <span>
                  <strong>Protein</strong> {metadata.nutritionalInfo.protein}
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
        {metadata.reviews.length > 0 && (
          <section className="mb-xl border-t border-outline-variant/20 pt-lg">
            <div className="flex justify-between items-end mb-lg">
              <div>
                <h3 className="font-headline-md text-headline-md mb-xs font-bold text-on-surface stitch-glow-line pb-1 inline-block">
                  Customer Reviews
                </h3>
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
              {metadata.reviews.map((review, i) => (
                <div key={i} className="p-md bg-white dark:bg-surface-container-low rounded-2xl shadow-sm border border-outline-variant/10">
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
        )}

        {/* Related Items */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-outline-variant/20 pt-lg">
            <h3 className="font-headline-md text-headline-md mb-lg font-bold text-on-surface stitch-glow-line pb-1 inline-block">
              Related Products
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
              {relatedProducts.map((item, idx) => {
                const delayClass = idx % 4 === 0 ? 'animation-delay-100' :
                                   idx % 4 === 1 ? 'animation-delay-200' :
                                   idx % 4 === 2 ? 'animation-delay-300' : 'animation-delay-500';
                return (
                  <div
                    key={item.id}
                    className={`card-3d-container flex flex-col justify-between animate-float-card ${delayClass}`}
                  >
                    <div
                      className="card-3d-card cursor-pointer transition-all duration-300 bg-white dark:bg-surface-container-low rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 flex flex-col justify-between h-full p-2"
                    >
                      <div className="card-3d-content">
                        <Link href={`/product/${item.id}`}>
                          <div className="aspect-square overflow-hidden bg-surface-container-low rounded-xl mb-2">
                            <img
                              className="w-full h-full object-cover card-3d-image"
                              alt={item.name}
                              src={item.image}
                            />
                          </div>
                        </Link>
                        <div className="p-sm pb-0">
                          <Link href={`/product/${item.id}`}>
                            <h4 className="font-bold text-on-surface mb-1 text-[15px] line-clamp-1 hover:text-primary transition-colors">
                              {item.name}
                            </h4>
                          </Link>
                          <p className="text-on-surface-variant text-[12px] mb-2">{item.unit}</p>
                        </div>
                      </div>
                      <div className="p-sm pt-0 flex items-center justify-between mt-auto card-3d-content">
                        <div className="flex flex-col">
                          <span className="text-primary font-bold text-body-lg">₹{item.price.toFixed(2)}</span>
                          {item.originalPrice && (
                            <span className="text-on-surface-variant line-through text-[11px]">
                              ₹{item.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart({
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              originalPrice: item.originalPrice,
                              image: item.image,
                              category: item.category,
                              unit: item.unit
                            });
                          }}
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
        )}
      </main>

      <Footer />
    </>
  );
}
