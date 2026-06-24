'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { PRODUCTS, Product } from '../../lib/products';

// High-quality preset images for shopkeepers to select easily
const IMAGE_PRESETS = [
  {
    name: 'Milk & Dairy',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4IFU_YcQtYZfAgW6tQ_LbR8HFAD7OjPCQhRyt4yqmS5o5fP8Yf8XsNJFiREl9-Qzf5sRk2OJBaKrv6s2ugp7qxHdLZJs4NupDKhFIJwxjxfwPIFLSqw7UCN8ZJT62WUYEKyxU6-5fD0npPlzoE0649v2M1OBbLjF48unIw_Bjg-uH55o28VlA2R6lyVzbFhzKPQVg5hDAXE64R1J6g6kvnclulwj-f6MOqYMA89Hh9da_nxdohOUmPvy-CQbVcbbbOK9xcYFeF4E'
  },
  {
    name: 'Cheese & Butter',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7QV8Dft5fSL3hPtzblqZ556h_8kytRyGll7_r8qJI49Mh_8bzS24HqcF0hweMBDnNjqdvYJk-P27AXNkTQpDw6jXyyd95bk3kXKFflGwPoRi15_JxHm1toNGmZV-Zf-0BvN371S3DDG2gZEo2MDDvn3O1T1w86G0zou-MthFZevJ66-W2lOHSKak5A64WciwtqWA-OlkgEhr_PoTQ7JuJ_QzRaAY72M98kB1io9cnpWRJhgZ_8D2BS-3AMlVr6zJEvFMNZ6pdVsE'
  },
  {
    name: 'Fresh Meat',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDan8cRHZ42v034IoCPcicsEbGK4nAJ-HZkj36stbk2NoRCrLT1Nqs0E6LCALunj5g9EpsKONdtCvRSMf_a2woo_cUkoqFt7TNKgHbrjcBFmB81WIRUExJ8I9SuWv2VaXOHzvY0mEouHDWOPD-qxODuKnWL8JMk-O-yC4Ax9OgryrtSjDgNpszTRq09fRXnN8tSc4Eie3MgdFdvqsVXLQ1D6eEAn3krwv8v7CZ0VPsmd_F4CsucnJkk8A_-PyJKP2S8y8w9JcXpg6Y'
  },
  {
    name: 'Bread & Bakery',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAFZ7NRM8H25mJvdhq1RHBdu-Gpi15PiU6W3RimO9xkElCD4c_9Cj2HeG1hJimOcTQhrfSSHEOSq9w-8SjMofb9whjlWJtAOuAlCes48OXS5WKgP1PRbJNdSaASwPgemRXpExZ62cVI8lOZWsTL3L6WFqCDTVdYevhvTbs-EL1AynfObA7fa5Ruwj5zyoKGCh11k586jgP3fPcvMYqIs6xo08S4itBBbpE1ZI1kLswYY2V5q5yr2azRUHeP4QC4oqG326Ndh2TGIE'
  },
  {
    name: 'Frozen Fruits/Ice Cream',
    url: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Fresh Fruits',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIxMMRMzJZtI5R6X-wbpo4pLZNX5CpOWGHSdJpiTRRsga9GaGRKU1fApEzOoDOKCdZuZaMoAXvrCArqAOr6LKPL1LF6h6FqBVprfXijddH9B3wAC03Ff2UeJzxXexsRuWZosavC1n1r478JvtWoQHh7ZZd7S3DZLTrba6BOY31VflBQiCr7LiCJaKGCP4whyViDY2ruVuWRCEebsoBoZx1AceTdQnUGxZXu7V0GgKtueRlHY7pNDT3lOjUbfUXU-8_GEM9URTTtAY'
  },
  {
    name: 'Vegetables',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmH9OK0lrgEQ_SSWoheEv2UibGPd9iw7BL73TYxrIdB1g7fgzZi-4ABKpKeHqoG4UUrJVmjr5OyeEGa_Pe8ueHyf00X_f3UxSPdegtqvga3qtu1dFsMP3yzazBycwiwkXgm2_Qr9qDv1IVWHOsTI0mZ8gcYexsq0SwtgXADbq5kbQN5dREQt7e1X3g8_Z1HJMYJLfYMxKImU_cNmUAhgJegvFMXKoxbo7pPhXgfJjKOCVSjq2qIJqnsK-W-cUyU5A_JYKuwHA1K8Q'
  },
  {
    name: 'Snacks & Pantry',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVN8LtUj6CE3Ubrd7o_RLrX-djeGJ9C6bueXPjPCvsBAddhz29SS3V1xT6_WUmKr_Co4AmHzb3y7lR-x2_I5z1eVocnMlunaDtdzTyxSwZgO1q_5K5gaY_Jum-PRQ4tCr-oqQ38l9RMOrOy0wYyoYZ3db1gSyzpOTJq0fLk6Vki0ZI-UaqX7E7HVHX9z2Dbovgu_spN_BMTbEIhvQQj7CrBZdsLdOy1Y7zUPuTDr7Co47UNt92R2OGgl4upNmCrhNQ-aa5VuoQhqM'
  }
];

export default function ShopkeeperDashboard() {
  const router = useRouter();
  const { user, addCustomProduct, productsVersion } = useCart();

  // Redirect if not a shopkeeper
  useEffect(() => {
    if (user && user.role !== 'shopkeeper') {
      router.push('/');
    }
  }, [user, router]);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [hasDiscount, setHasDiscount] = useState(false);
  const [category, setCategory] = useState('Organic • Dairy');
  const [unit, setUnit] = useState('each');
  const [description, setDescription] = useState('');
  const [imageType, setImageType] = useState<'preset' | 'url'>('preset');
  const [selectedPreset, setSelectedPreset] = useState(IMAGE_PRESETS[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch only products listed by this shopkeeper
  const myProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.sellerEmail === user?.email);
  }, [user, productsVersion]);

  // Handle product addition
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!user) return;

    if (!name.trim()) {
      setErrorMsg('Product name is required');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMsg('Please enter a valid price greater than 0');
      return;
    }

    const originalPriceNum = parseFloat(originalPrice);
    if (hasDiscount && (isNaN(originalPriceNum) || originalPriceNum <= priceNum)) {
      setErrorMsg('Actual price must be a valid number greater than the discount price');
      return;
    }

    const imageUrl = imageType === 'preset' ? selectedPreset : customImageUrl.trim();
    if (!imageUrl) {
      setErrorMsg('Please specify a product image URL or select a preset');
      return;
    }

    const newProduct: Product = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: name.trim(),
      price: priceNum,
      originalPrice: hasDiscount ? originalPriceNum : undefined,
      image: imageUrl,
      category,
      unit: unit.trim() || 'each',
      description: description.trim() || `${name.trim()} - Premium fresh selection from our shop.`,
      sellerPhone: user.phone,
      sellerEmail: user.email
    };

    try {
      addCustomProduct(newProduct);
      setSuccessMsg('Product listed successfully!');
      // Reset Form
      setName('');
      setPrice('');
      setOriginalPrice('');
      setHasDiscount(false);
      setDescription('');
      setUnit('each');
      setCustomImageUrl('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setErrorMsg('Failed to list product. Please try again.');
    }
  };

  // Handle product deletion
  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you sure you want to remove this product listing?')) {
      const savedCustomProducts = localStorage.getItem('pcmart_custom_products');
      if (savedCustomProducts) {
        try {
          let customProds = JSON.parse(savedCustomProducts) as Product[];
          customProds = customProds.filter(p => p.id !== productId);
          localStorage.setItem('pcmart_custom_products', JSON.stringify(customProds));
          
          // Also remove from mutable array in memory
          const idx = PRODUCTS.findIndex(p => p.id === productId);
          if (idx !== -1) {
            PRODUCTS.splice(idx, 1);
          }
          // Increment version trigger
          router.refresh();
        } catch (e) {
          console.error(e);
        }
      }
    }
  };

  if (!user || user.role !== 'shopkeeper') {
    return (
      <>
        <Header />
        <main className="flex-grow flex items-center justify-center p-xl">
          <div className="bg-white dark:bg-surface-dim p-xl rounded-[2rem] border border-outline-variant/30 text-center max-w-md shadow-2xl space-y-md">
            <span className="material-symbols-outlined text-[64px] text-error">lock</span>
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface">Access Denied</h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Please sign in with a **Shopkeeper Account** to access this dashboard.
            </p>
            <Link
              href="/login"
              className="bg-primary hover:bg-primary-container text-white py-3 px-8 rounded-full font-label-md transition-all active:scale-95 inline-block font-bold cursor-pointer"
            >
              Log In as Shopkeeper
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        {/* Welcome Header */}
        <section className="mb-xl flex flex-col md:flex-row md:items-center justify-between gap-md border-b border-outline-variant/30 pb-lg">
          <div>
            <span className="text-secondary font-label-md uppercase tracking-widest font-bold">Shopkeeper Console</span>
            <h1 className="font-display-lg text-display-lg font-bold text-on-surface text-4xl md:text-5xl mt-1 stitch-glow-line pb-2 inline-block">
              Welcome back, {user.name}
            </h1>
            <p className="text-on-surface-variant font-body-md mt-2">
              Add products, upload prices, and view your store items.
            </p>
          </div>
          <div className="flex items-center gap-base bg-secondary-container/20 p-md rounded-2xl border border-secondary/20">
            <span className="material-symbols-outlined text-secondary text-[32px]">storefront</span>
            <div>
              <p className="font-label-md text-secondary font-bold text-xs uppercase tracking-wider">Registered Phone</p>
              <p className="font-headline-md text-on-surface font-semibold text-sm">{user.phone}</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
          {/* Left Column: Form to Put Product */}
          <section className="lg:col-span-5 bg-white dark:bg-surface-dim p-lg rounded-[2rem] border border-outline-variant/35 shadow-xl space-y-lg h-fit">
            <div className="flex items-center gap-base">
              <span className="material-symbols-outlined text-secondary">add_circle</span>
              <h2 className="font-headline-md text-headline-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">Put New Product</h2>
            </div>

            {successMsg && (
              <div className="p-3 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-semibold">
                ✓ {successMsg}
              </div>
            )}
            {errorMsg && (
              <div className="p-3 bg-error/10 text-error border border-error/20 rounded-xl text-sm font-semibold">
                ✗ {errorMsg}
              </div>
            )}

            <form onSubmit={handleAddProduct} className="space-y-md">
              <div className="space-y-xs">
                <label className="font-label-md text-on-surface-variant font-semibold">Product Title</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                  placeholder="e.g. Organic Jersey Cream Milk"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-sm">
                <div className="space-y-xs">
                  <label className="font-label-md text-on-surface-variant font-semibold">Unit Size</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                    placeholder="e.g. 1 Gallon, pack"
                    required
                  />
                </div>
                <div className="flex flex-col justify-end pb-3">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={hasDiscount}
                      onChange={(e) => {
                        setHasDiscount(e.target.checked);
                        if (!e.target.checked) setOriginalPrice('');
                      }}
                      className="w-5 h-5 rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer"
                    />
                    <span className="font-label-md text-on-surface-variant font-semibold text-sm">
                      Offer a discount
                    </span>
                  </label>
                </div>
              </div>

              {hasDiscount ? (
                <div className="grid grid-cols-2 gap-sm">
                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">Actual Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.10"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                      placeholder="e.g. 599"
                      required={hasDiscount}
                    />
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">Discount Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.10"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                      placeholder="e.g. 399"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-xs">
                  <label className="font-label-md text-on-surface-variant font-semibold">Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.10"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                    placeholder="e.g. 499"
                    required
                  />
                </div>
              )}

              <div className="space-y-xs">
                <label className="font-label-md text-on-surface-variant font-semibold">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface cursor-pointer font-bold"
                >
                  <option value="Organic • Dairy">Dairy</option>
                  <option value="Fresh • Meat">Meat</option>
                  <option value="Bakery • Freshly Baked">Bakery</option>
                  <option value="Frozen • Fruits">Frozen</option>
                  <option value="Organic • Produce">Produce</option>
                  <option value="Pantry • Snacks">Pantry</option>
                </select>
              </div>

              {/* Image Input Selection */}
              <div className="space-y-xs">
                <label className="font-label-md text-on-surface-variant font-semibold block mb-1">Product Image</label>
                <div className="flex gap-sm mb-2">
                  <button
                    type="button"
                    onClick={() => setImageType('preset')}
                    className={`flex-1 py-2 rounded-lg font-label-md text-xs font-semibold cursor-pointer border transition-all ${
                      imageType === 'preset'
                        ? 'bg-secondary text-white border-secondary'
                        : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    Select Preset
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageType('url')}
                    className={`flex-1 py-2 rounded-lg font-label-md text-xs font-semibold cursor-pointer border transition-all ${
                      imageType === 'url'
                        ? 'bg-secondary text-white border-secondary'
                        : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    Paste URL
                  </button>
                </div>

                {imageType === 'preset' ? (
                  <div className="grid grid-cols-4 gap-xs border border-outline-variant/30 p-2 rounded-xl bg-surface-container-lowest max-h-36 overflow-y-auto hide-scrollbar">
                    {IMAGE_PRESETS.map((img) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setSelectedPreset(img.url)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all hover:scale-95 relative ${
                          selectedPreset === img.url ? 'border-secondary' : 'border-transparent'
                        }`}
                        title={img.name}
                      >
                        <img src={img.url} className="w-full h-full object-cover" alt={img.name} />
                        {selectedPreset === img.url && (
                          <div className="absolute inset-0 bg-secondary/20 flex items-center justify-center text-white">
                            <span className="material-symbols-outlined text-xs font-bold">check</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="url"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface"
                    placeholder="https://example.com/product.jpg"
                  />
                )}
              </div>

              <div className="space-y-xs">
                <label className="font-label-md text-on-surface-variant font-semibold">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-surface border border-outline-variant rounded-xl p-3 focus:ring-2 focus:ring-secondary focus:outline-none transition-all text-[15px] text-on-surface resize-none"
                  placeholder="Tell customers about the quality and origins..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-secondary text-white font-bold rounded-xl shadow-lg hover:bg-opacity-95 active:scale-98 transition-all flex items-center justify-center gap-base cursor-pointer"
              >
                <span className="material-symbols-outlined">publish</span>
                List Product for Sale
              </button>
            </form>
          </section>

          {/* Right Column: Active Listings */}
          <section className="lg:col-span-7 space-y-md">
            <div className="bg-white dark:bg-surface-dim p-lg rounded-[2rem] border border-outline-variant/35 shadow-xl">
              <div className="flex items-center justify-between mb-lg">
                <div className="flex items-center gap-base">
                  <span className="material-symbols-outlined text-secondary">list_alt</span>
                  <h2 className="font-headline-md text-headline-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">Your Listed Products</h2>
                </div>
                <span className="bg-secondary/15 text-secondary px-3 py-1 rounded-full text-xs font-bold font-label-md">
                  {myProducts.length} Active Listings
                </span>
              </div>

              {myProducts.length === 0 ? (
                <div className="text-center py-xl opacity-60 space-y-sm">
                  <span className="material-symbols-outlined text-[48px] text-outline-variant">storefront</span>
                  <p className="font-headline-md">No products listed yet.</p>
                  <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                    Fill in the form on the left to add product images and prices to your store!
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-outline-variant/20 max-h-[500px] overflow-y-auto pr-2">
                  {myProducts.map((product) => (
                    <div key={product.id} className="py-md flex items-center justify-between gap-md first:pt-0 last:pb-0">
                      <div className="flex items-center gap-md">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-container shrink-0">
                          <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                        </div>
                        <div>
                          <h4 className="font-bold text-on-surface text-sm line-clamp-1">{product.name}</h4>
                          <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">
                            {product.category}
                          </span>
                          <p className="text-xs text-on-surface-variant">per {product.unit}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-lg">
                        <div className="text-right">
                          <span className="font-bold text-primary text-sm">₹{product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="block text-[10px] text-on-surface-variant line-through leading-none mt-1">
                              Actual: ₹{product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="material-symbols-outlined text-error hover:bg-error/10 p-2 rounded-full cursor-pointer transition-colors"
                          title="Remove product"
                        >
                          delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Quick stats / Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
              <div className="bg-surface-container-low p-md rounded-2xl border border-outline-variant/15 flex items-center gap-md">
                <span className="material-symbols-outlined text-primary text-[36px]">sell</span>
                <div>
                  <h4 className="font-bold text-xs text-on-surface-variant uppercase">Listings Value</h4>
                  <p className="font-bold text-lg text-primary">
                    ₹{myProducts.reduce((sum, p) => sum + p.price, 0).toFixed(2)} total
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-low p-md rounded-2xl border border-outline-variant/15 flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary text-[36px]">contact_phone</span>
                <div>
                  <h4 className="font-bold text-xs text-on-surface-variant uppercase">WhatsApp Orders</h4>
                  <p className="font-bold text-xs text-on-surface">
                    Direct routing enabled to your registered phone.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
