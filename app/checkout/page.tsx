'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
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
    appliedPromo,
    applyPromoCode,
    clearCart,
    user
  } = useCart();

  // Checkout Steps: 1 = Cart & Delivery, 2 = Payment Gateway, 3 = Confirmation
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);

  // Delivery Form Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [saveAddress, setSaveAddress] = useState(false);

  // Payment Gateway Form Fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);

  // Razorpay Integration States
  const [paymentTransactionId, setPaymentTransactionId] = useState('');
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [razorpayOrderId, setRazorpayOrderId] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [selectedBank, setSelectedBank] = useState('');
  const [upiIdInput, setUpiIdInput] = useState('');

  React.useEffect(() => {
    if (user) {
      setFullName(user.name);
      setPhone(user.phone);
      setAddress(user.address);
      setCity(user.city);
      setZip(user.zip);
    }
  }, [user]);

  // Promo State
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Form errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess(false);
    if (!promoInput) return;
    
    const success = applyPromoCode(promoInput);
    if (success) {
      setPromoSuccess(true);
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try FRESH10 or SAVE5.');
    }
  };

  // Step 1: Validate Delivery details and go to Payment Gateway
  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty. Add products before placing an order.');
      return;
    }

    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (!address.trim()) newErrors.address = 'Street address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!zip.trim()) newErrors.zip = 'Zip code is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 100, behavior: 'smooth' });
      return;
    }

    setErrors({});
    setCheckoutStep(2);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  // Dynamically load Razorpay checkout script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Handle order creation and Razorpay popup/overlay launch
  const handleRazorpayPayment = async () => {
    setIsPlacingOrder(true);
    try {
      const response = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total }),
      });

      if (!response.ok) {
        throw new Error('Failed to initiate order creation with gateway');
      }

      const order = await response.json();
      setRazorpayOrderId(order.id);

      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      const isMock = order.isMock || !keyId || keyId.includes('dummyId');

      if (isMock) {
        // Open the custom premium Razorpay Mock modal since we are using dummy keys
        setIsRazorpayModalOpen(true);
        setIsPlacingOrder(false);
        return;
      }

      // Load Razorpay SDK
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Razorpay SDK failed to load. Please check your internet connection.');
        setIsPlacingOrder(false);
        return;
      }

      // Open real Razorpay Checkout overlay
      const options = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'PCMart',
        description: 'Secure Order Payment',
        order_id: order.id,
        handler: async function (res: any) {
          setIsPlacingOrder(true);
          const verifyResponse = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: res.razorpay_order_id,
              razorpay_payment_id: res.razorpay_payment_id,
              razorpay_signature: res.razorpay_signature,
            }),
          });

          const verifyData = await verifyResponse.json();
          setIsPlacingOrder(false);

          if (verifyData.status === 'success') {
            setPaymentTransactionId(res.razorpay_payment_id);
            setCheckoutStep(3);
          } else {
            alert('Payment verification failed! Please try again.');
          }
        },
        prefill: {
          name: fullName,
          contact: phone,
          email: user?.email || '',
        },
        theme: {
          color: '#10B981',
        },
        modal: {
          ondismiss: function () {
            setIsPlacingOrder(false);
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      alert(err.message || 'An error occurred during payment');
      setIsPlacingOrder(false);
    }
  };

  // Mock payment success for testing when real credentials are not present
  const handleMockPaymentSuccess = async () => {
    setIsPlacingOrder(true);
    const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 11)}`;
    const mockSignature = `sig_mock_${Math.random().toString(36).substring(2, 11)}`;

    try {
      const response = await fetch('/api/razorpay/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: razorpayOrderId,
          razorpay_payment_id: mockPaymentId,
          razorpay_signature: mockSignature,
        }),
      });

      const verifyData = await response.json();
      setIsPlacingOrder(false);

      if (verifyData.status === 'success') {
        setPaymentTransactionId(mockPaymentId);
        setIsRazorpayModalOpen(false);
        setCheckoutStep(3);
      } else {
        alert('Mock payment verification failed.');
      }
    } catch (err) {
      console.error(err);
      setIsPlacingOrder(false);
    }
  };

  // Format Card Number input with spaces
  const handleCardNumberChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(v);
    }
  };

  // Format Expiry date (MM/YY)
  const handleExpiryChange = (value: string) => {
    const clean = value.replace(/[^0-9]/g, '');
    if (clean.length >= 2) {
      setCardExpiry(`${clean.slice(0, 2)}/${clean.slice(2, 4)}`);
    } else {
      setCardExpiry(clean);
    }
  };

  const triggerWhatsAppRedirect = () => {
    // Check if any product has seller details, otherwise use mock default
    const sellerItem = cart.find(item => (item as any).sellerPhone);
    const targetPhone = sellerItem?.sellerPhone || '911234567890'; // default dummy number (standard formatting)

    const orderSummary = cart
      .map(item => `• ${item.name} x ${item.quantity} (₹${(item.price * item.quantity).toFixed(2)})`)
      .join('\n');

    const message = `Hello Shopkeeper! A customer has placed a new order on PCMart.

Order Summary:
${orderSummary}

Subtotal: ₹${subtotal.toFixed(2)}
Estimated Taxes: ₹${tax.toFixed(2)}
Delivery Fee: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
Total Paid: ₹${total.toFixed(2)} (Paid via Secure Gateway)

Customer Details:
- Name: ${fullName}
- Phone: ${phone}
- Address: ${address}, ${city}, ${zip}`;

    const url = `https://wa.me/${targetPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleModalClose = () => {
    clearCart();
    router.push('/');
  };

  if (checkoutStep === 3) {
    return (
      <>
        <Header />
        <main className="flex-grow w-full max-w-6xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
          <div className="bg-surface-container-low p-8 md:p-16 rounded-[2.5rem] border border-outline-variant/30 shadow-2xl text-center space-y-10">

            {/* Animated check circle */}
            <div className="w-28 h-28 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto animate-bounce">
              <span className="material-symbols-outlined text-[72px] font-bold">check_circle</span>
            </div>

            {/* Hero Text */}
            <div className="space-y-4 max-w-4xl mx-auto">
              <h1 className="font-display-lg text-4xl md:text-6xl text-primary font-extrabold tracking-tight leading-tight stitch-glow-line pb-2 inline-block">
                Order Placed Successfully!
              </h1>
              <p className="font-headline-md text-secondary font-bold text-xl md:text-2xl">
                Amount has been successfully sent to the shopkeeper's account.
              </p>
              <p className="font-body-lg text-on-surface-variant text-base md:text-xl leading-relaxed w-full">
                Thank you, <strong>{fullName}</strong>. Your payment of <strong>₹{total.toFixed(2)}</strong> has been processed via our secure gateway and credited directly to the shopkeeper.
              </p>
            </div>

            {/* Transaction Receipt / Details Block */}
            <div className="bg-white dark:bg-surface-dim p-8 md:p-10 rounded-3xl border border-outline-variant/40 max-w-4xl mx-auto shadow-md text-left">
              <h3 className="font-headline-md font-bold text-on-surface text-xl mb-6 pb-4 border-b border-outline-variant/30 stitch-glow-line pb-1 inline-block">
                Order Receipt
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 font-sans">
                <div className="flex justify-between items-center py-4 border-b border-outline-variant/20 md:pr-8">
                  <span className="text-on-surface-variant text-base font-semibold">Payment Status:</span>
                  <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">verified</span> Transferred to Seller
                  </span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-outline-variant/20 md:pl-8 md:border-l border-outline-variant/20">
                  <span className="text-on-surface-variant text-base font-semibold">Transaction ID:</span>
                  <span className="font-mono text-sm font-bold text-on-surface select-all">
                    {paymentTransactionId || 'pay_mock_default123'}
                  </span>
                </div>
                <div className="flex justify-between items-start py-4 border-b border-outline-variant/20 md:pr-8">
                  <span className="text-on-surface-variant text-base font-semibold">Delivery Address:</span>
                  <span className="font-bold text-on-surface text-base text-right max-w-[280px]">{address}, {city}, {zip}</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-outline-variant/20 md:pl-8 md:border-l border-outline-variant/20">
                  <span className="text-on-surface-variant text-base font-semibold">Estimated Delivery:</span>
                  <span className="font-bold text-secondary text-base flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">schedule</span> In 35–45 mins
                  </span>
                </div>
                <div className="flex justify-between items-center py-4 md:pr-8">
                  <span className="text-on-surface-variant text-base font-semibold">Amount Credited:</span>
                  <span className="font-extrabold text-primary text-2xl">₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-4 md:pl-8 md:border-l border-outline-variant/20">
                  <span className="text-on-surface-variant text-base font-semibold">Gateway Platform:</span>
                  <span className="font-bold text-secondary text-base">Razorpay Secure</span>
                </div>
              </div>
            </div>

            {/* WHATSAPP NOTIFICATION TRIGGER */}
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="bg-surface-container-highest p-6 rounded-2xl border border-outline-variant/35 flex items-start gap-4 text-left">
                <span className="material-symbols-outlined text-primary text-[32px] shrink-0 mt-0.5">info</span>
                <div>
                  <h4 className="font-label-md text-on-surface font-bold text-lg mb-1">Important Next Step</h4>
                  <p className="text-base text-on-surface-variant leading-relaxed">
                    To complete your order, please click below to send the full order summary directly to the shopkeeper's WhatsApp. This confirms the order with them instantly!
                  </p>
                </div>
              </div>

              <button
                onClick={triggerWhatsAppRedirect}
                className="w-full py-5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-3 text-lg"
              >
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSiNMCxa-z4ioBNXB117pJopzKFksy2ZL1gIaQVnkHbpiWwnHVsAEGF9ooLz7IEU19Wq5yJydPS7O8yXIbbzBYkx5y4-Z6weq26pVwD8RjkVrgej9RgnVdlvS8Sr6A_t9hTk6CtdWX4VJegIFP9G8vN8mALDa7B9wD0GSeev7UfvuzedtE_RfpcZwWX47pEGcrmLOuA-GQxdA-KNEW2GgmaobZ41upfAOhPZ9vcGRFeMuqRVdQxfEIaN-vTgTErcru4vHKb9U42Kg"
                  className="h-6 w-6 object-contain invert"
                  alt="WhatsApp Icon"
                />
                Send Order Details to Shopkeeper
              </button>
            </div>

            <div className="max-w-4xl mx-auto">
              <button
                onClick={handleModalClose}
                className="w-full py-4 bg-surface-container-high hover:bg-outline-variant/30 text-on-surface font-bold rounded-2xl transition-all active:scale-95 cursor-pointer text-lg"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
          {/* Left Column: Cart & Details Form */}
          <div className="lg:col-span-8 space-y-lg">
            <section>
              <h1 className="font-headline-lg text-headline-lg mb-md text-on-surface font-bold text-3xl stitch-glow-line pb-1 inline-block">Secure Checkout</h1>
              
              {/* Checkout Progress Tracker */}
              <div className="flex items-center justify-between mb-lg bg-surface-container-low p-md rounded-xl border border-outline-variant/30 shadow-sm">
                <div className="flex items-center gap-sm">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold font-label-md">1</div>
                  <span className="font-label-md text-primary font-bold text-sm">Delivery Address</span>
                </div>
                <div className="flex-grow h-[2px] bg-outline-variant mx-4"></div>
                <div className="flex items-center gap-sm">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold font-label-md ${
                    checkoutStep >= 2 ? 'bg-primary text-on-primary' : 'border-2 border-outline-variant text-on-surface-variant'
                  }`}>2</div>
                  <span className={`font-label-md text-sm ${
                    checkoutStep >= 2 ? 'text-primary font-bold' : 'text-on-surface-variant'
                  }`}>Payment Gateway</span>
                </div>
              </div>

              {/* Cart Summary Header */}
              {checkoutStep === 1 && (
                <div className="space-y-base mb-lg">
                  <div className="flex items-center justify-between px-md pb-xs border-b border-outline-variant">
                    <span className="font-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-xs">Product Details</span>
                    <span className="font-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-xs">Total</span>
                  </div>

                  {cart.length === 0 ? (
                    <div className="bg-surface-container-lowest p-xl rounded-xl text-center border border-dashed border-outline-variant/50">
                      <span className="material-symbols-outlined text-[48px] text-outline-variant mb-2">shopping_cart</span>
                      <p className="font-headline-md text-on-surface-variant mb-4">Your cart is empty</p>
                      <Link href="/produce" className="bg-primary text-white px-6 py-2.5 rounded-full font-label-md hover:bg-primary-container transition-all inline-block cursor-pointer font-bold">
                        Browse Catalog
                      </Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-transparent hover:border-primary-fixed-dim transition-all flex flex-col sm:flex-row items-center gap-md"
                      >
                        {/* Image */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container shrink-0 border border-outline-variant/10">
                          <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
                        </div>

                        {/* Info */}
                        <div className="flex-grow text-center sm:text-left">
                          <h3 className="font-headline-md text-[16px] text-on-surface font-bold">{item.name}</h3>
                          <p className="text-on-surface-variant text-[11px]">{item.unit}</p>
                          <span className="text-primary font-bold mt-1 block">₹{item.price.toFixed(2)}</span>
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center gap-sm bg-surface-container rounded-full px-4 py-1.5 my-2 sm:my-0">
                          <button
                            type="button"
                            className="material-symbols-outlined text-primary hover:bg-white rounded-full p-1 cursor-pointer text-[18px]"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            remove
                          </button>
                          <span className="font-label-md w-8 text-center text-on-surface font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            className="material-symbols-outlined text-primary hover:bg-white rounded-full p-1 cursor-pointer text-[18px]"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            add
                          </button>
                        </div>

                        {/* Totals / Remove */}
                        <div className="text-center sm:text-right shrink-0">
                          <span className="font-headline-md text-[18px] text-primary font-bold">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="block mt-1 text-error text-[12px] font-label-md hover:underline cursor-pointer w-full sm:w-auto"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </section>

            {/* STEP 1: Delivery Address Form */}
            {checkoutStep === 1 && (
              <form onSubmit={handleProceedToPayment} className="bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-md">
                <div className="flex items-center gap-sm mb-lg">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                  <h2 className="font-headline-md text-headline-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">Delivery Address Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-surface-container-lowest border ${
                        errors.fullName ? 'border-error ring-1 ring-error' : 'border-outline-variant'
                      } rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-[15px] text-on-surface`}
                      placeholder="Johnathan Doe"
                    />
                    {errors.fullName && <p className="text-error text-xs font-semibold">{errors.fullName}</p>}
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full bg-surface-container-lowest border ${
                        errors.phone ? 'border-error ring-1 ring-error' : 'border-outline-variant'
                      } rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-[15px] text-on-surface`}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <p className="text-error text-xs font-semibold">{errors.phone}</p>}
                  </div>

                  <div className="space-y-xs md:col-span-2">
                    <label className="font-label-md text-on-surface-variant font-semibold">Street Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full bg-surface-container-lowest border ${
                        errors.address ? 'border-error ring-1 ring-error' : 'border-outline-variant'
                      } rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-[15px] text-on-surface`}
                      placeholder="123 Fresh Lane, Suite 400"
                    />
                    {errors.address && <p className="text-error text-xs font-semibold">{errors.address}</p>}
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={`w-full bg-surface-container-lowest border ${
                        errors.city ? 'border-error ring-1 ring-error' : 'border-outline-variant'
                      } rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-[15px] text-on-surface`}
                      placeholder="San Francisco"
                    />
                    {errors.city && <p className="text-error text-xs font-semibold">{errors.city}</p>}
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-md text-on-surface-variant font-semibold">Zip Code</label>
                    <input
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className={`w-full bg-surface-container-lowest border ${
                        errors.zip ? 'border-error ring-1 ring-error' : 'border-outline-variant'
                      } rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none transition-all text-[15px] text-on-surface`}
                      placeholder="94107"
                    />
                    {errors.zip && <p className="text-error text-xs font-semibold">{errors.zip}</p>}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-md hover:bg-opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Secure Payment</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: Secure Payment Gateway Form */}
            {checkoutStep === 2 && (
              <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant/30 shadow-sm space-y-lg text-center py-xl">
                <div className="flex items-center justify-between pb-sm border-b border-outline-variant/20 text-left">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-secondary">payment</span>
                    <h2 className="font-headline-md text-headline-md font-bold text-on-surface stitch-glow-line pb-1 inline-block">Secure Gateway Payment</h2>
                  </div>
                  <button
                    onClick={() => setCheckoutStep(1)}
                    className="text-primary font-label-sm hover:underline cursor-pointer flex items-center gap-1 font-semibold"
                  >
                    <span className="material-symbols-outlined text-sm">west</span> Back to Address
                  </button>
                </div>

                <div className="w-full max-w-[450px] mx-auto space-y-md">
                  <div className="w-full p-6 bg-surface-container-highest rounded-2xl border border-outline-variant/30 flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-pulse">
                      <span className="material-symbols-outlined text-3xl">verified_user</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-headline-md font-bold text-on-surface text-lg">Razorpay Secure Checkout</h3>
                      <p className="text-sm text-on-surface-variant">Pay seamlessly via UPI, Cards, Netbanking, or Wallets.</p>
                    </div>
                    
                    <div className="py-2 px-4 bg-primary/10 rounded-full text-xs font-bold text-primary inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">lock</span> Fully Encrypted & Secure
                    </div>
                  </div>

                  <button
                    onClick={handleRazorpayPayment}
                    disabled={isPlacingOrder}
                    className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-3 text-lg"
                  >
                    {isPlacingOrder ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-xl">sync</span>
                        <span>Initializing Gateway...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined">payments</span>
                        <span>Proceed to Pay ₹{total.toFixed(2)}</span>
                      </>
                    )}
                  </button>
                  
                  <p className="text-xs text-on-surface-variant italic">
                    Note: If using demo credentials, a simulated secure Razorpay overlay will open to allow easy testing.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Sidebar Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-[120px] space-y-lg">
              <div className="bg-surface-container-highest p-lg rounded-2xl shadow-lg border border-outline-variant/20">
                <h2 className="font-headline-md text-headline-md mb-lg font-bold text-on-surface">Order Summary</h2>
                
                <div className="space-y-md">
                  <div className="flex justify-between font-body-md text-on-surface-variant text-[15px]">
                    <span>Subtotal</span>
                    <span className="text-on-surface font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-body-md text-on-surface-variant text-[15px]">
                    <span>Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="text-primary font-semibold font-bold">FREE</span>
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

                  <div className="pt-md border-t border-outline-variant/30 flex justify-between items-end">
                    <div>
                      <span className="font-label-md text-on-surface-variant uppercase block text-[11px] font-semibold">Total Amount</span>
                      <span className="font-display-lg text-[32px] text-primary font-bold">₹{total.toFixed(2)}</span>
                    </div>
                    {appliedPromo && (
                      <span className="font-label-sm text-primary-container bg-primary-fixed-dim/30 px-3 py-1 rounded-full text-xs font-semibold">
                        Promo Active
                      </span>
                    )}
                  </div>
                </div>

                {/* Promo Code Input (Visible in Address Step) */}
                {checkoutStep === 1 && (
                  <div className="mt-lg space-y-md border-t border-outline-variant/20 pt-lg">
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full bg-surface border border-outline-variant rounded-lg py-3 pl-4 pr-20 focus:ring-2 focus:ring-primary focus:outline-none text-[14px]"
                        placeholder="Promo Code"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="absolute right-2 top-2 bottom-2 px-4 bg-primary text-on-primary rounded-md font-label-md hover:bg-primary-container transition-all cursor-pointer text-xs font-bold"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-error text-xs font-semibold">{promoError}</p>}
                    {promoSuccess && <p className="text-primary text-xs font-semibold">✓ Promo code applied successfully!</p>}
                    {appliedPromo && !promoSuccess && (
                      <p className="text-primary text-xs font-semibold">✓ Code {appliedPromo} active.</p>
                    )}
                  </div>
                )}
              </div>

              {/* Security badges */}
              <div className="grid grid-cols-2 gap-md">
                <div className="bg-surface-container-low p-md rounded-xl text-center border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary mb-2 text-[32px]">verified_user</span>
                  <p className="font-label-md text-on-surface font-semibold text-xs">Secure Checkout</p>
                </div>
                <div className="bg-surface-container-low p-md rounded-xl text-center border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary mb-2 text-[32px]">schedule</span>
                  <p className="font-label-md text-on-surface font-semibold text-xs">Freshness Guarantee</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />

      {/* MOCK RAZORPAY MODAL OVERLAY */}
      {isRazorpayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-sans">
          <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-[2rem] border border-outline-variant/30 shadow-2xl overflow-hidden flex flex-col md:flex-row h-[550px] animate-scale-up">
            
            {/* Modal Sidebar */}
            <div className="w-full md:w-5/12 bg-zinc-100 dark:bg-zinc-800/80 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-outline-variant/30 text-zinc-900 dark:text-zinc-100">
              <div className="space-y-6">
                {/* Razorpay Brand */}
                <div className="flex items-center gap-2">
                  <span className="bg-blue-600 text-white px-2 py-0.5 rounded font-extrabold tracking-tight text-xs font-mono">R</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400 text-lg">Razorpay</span>
                  <span className="px-2 py-0.5 bg-yellow-400/20 text-yellow-600 dark:text-yellow-400 rounded text-[10px] font-bold uppercase tracking-wider">Test Mode</span>
                </div>

                {/* Amount details */}
                <div className="space-y-1">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Payment Amount</span>
                  <h3 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-sans">₹{total.toFixed(2)}</h3>
                  <div className="text-[10px] text-zinc-400 font-mono truncate max-w-[150px]">{razorpayOrderId}</div>
                </div>

                {/* User Info */}
                <div className="text-xs space-y-1.5 border-t border-outline-variant/20 pt-4">
                  <div className="font-bold text-zinc-800 dark:text-zinc-200">{fullName}</div>
                  <div className="text-zinc-500 dark:text-zinc-400">{phone}</div>
                  <div className="text-zinc-500 dark:text-zinc-400 truncate">{user?.email || 'customer@pcmart.in'}</div>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-1.5 text-xs text-zinc-400">
                <span className="material-symbols-outlined text-emerald-500 text-sm font-bold">shield</span>
                <span>Secured by Razorpay</span>
              </div>
            </div>

            {/* Modal Body / Methods */}
            <div className="w-full md:w-7/12 p-6 flex flex-col justify-between overflow-y-auto bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-lg">Select Payment Method</h4>
                  <button 
                    onClick={() => {
                      setIsRazorpayModalOpen(false);
                      setIsPlacingOrder(false);
                    }}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer p-1"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>

                {/* Payment Option Tabs */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSelectedMethod('card')}
                    className={`py-3 px-1 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      selectedMethod === 'card'
                        ? 'border-blue-600 bg-blue-50/10 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400'
                        : 'border-outline-variant/30 bg-surface hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">credit_card</span>
                    <span>Card</span>
                  </button>
                  <button
                    onClick={() => setSelectedMethod('upi')}
                    className={`py-3 px-1 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      selectedMethod === 'upi'
                        ? 'border-blue-600 bg-blue-50/10 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400'
                        : 'border-outline-variant/30 bg-surface hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg font-bold">qr_code_2</span>
                    <span>UPI / QR</span>
                  </button>
                  <button
                    onClick={() => setSelectedMethod('netbanking')}
                    className={`py-3 px-1 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      selectedMethod === 'netbanking'
                        ? 'border-blue-600 bg-blue-50/10 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400'
                        : 'border-outline-variant/30 bg-surface hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">account_balance</span>
                    <span>Netbanking</span>
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="space-y-4 pt-2 font-sans">
                  {selectedMethod === 'card' && (
                    <div className="space-y-4">
                      {/* Premium card mini view */}
                      <div className="p-4 bg-gradient-to-tr from-stone-900 via-zinc-800 to-zinc-700 rounded-xl text-white space-y-3 shadow-md relative overflow-hidden">
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] uppercase tracking-widest opacity-60">PCMart Secure Card</span>
                          <span className="font-bold italic text-sm tracking-wider">VISA</span>
                        </div>
                        <div className="text-base tracking-widest font-mono text-center font-bold my-1">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </div>
                        <div className="flex justify-between items-end text-[9px] opacity-75 font-mono">
                          <div>
                            <span className="block opacity-60 text-[8px] uppercase">Holder</span>
                            <span className="font-bold block truncate max-w-[100px]">{cardName || 'CARDHOLDER'}</span>
                          </div>
                          <div className="text-right">
                            <span className="block opacity-60 text-[8px] uppercase">Expires</span>
                            <span className="font-bold block">{cardExpiry || 'MM/YY'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 text-left">
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">Cardholder Name</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Johnathan Doe"
                            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">Card Number</label>
                          <input
                            type="text"
                            maxLength={19}
                            value={cardNumber}
                            onChange={(e) => handleCardNumberChange(e.target.value)}
                            placeholder="4111 2222 3333 4444"
                            className="w-full bg-zinc-50 dark:bg-zinc-800 border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">Expiry Date</label>
                            <input
                              type="text"
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => handleExpiryChange(e.target.value)}
                              placeholder="MM/YY"
                              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">CVV Code</label>
                            <input
                              type="text"
                              maxLength={3}
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                              placeholder="123"
                              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-blue-600"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedMethod === 'upi' && (
                    <div className="space-y-4 text-center">
                      <div className="flex justify-center pt-2">
                        <div className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-2xl border border-outline-variant/30">
                          {/* Beautiful QR Code Simulation */}
                          <div className="w-32 h-32 bg-white border border-zinc-200 p-2 flex flex-col justify-between items-center rounded-xl relative">
                            {/* QR Graphic Grid */}
                            <div className="w-full h-full opacity-70 grid grid-cols-6 gap-0.5">
                              {Array.from({ length: 36 }).map((_, i) => (
                                <div key={i} className={`rounded-sm ${
                                  (i === 0 || i === 5 || i === 30 || i === 35 || i % 4 === 0 || i % 9 === 0) 
                                    ? 'bg-zinc-800' 
                                    : 'bg-transparent'
                                }`}></div>
                              ))}
                            </div>
                            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold bg-white/95 px-2 py-1 rounded shadow text-blue-600 border border-blue-200">
                              Scan QR Code
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative max-w-[250px] mx-auto text-left">
                        <input
                          type="text"
                          value={upiIdInput}
                          onChange={(e) => setUpiIdInput(e.target.value)}
                          placeholder="e.g. customer@upi"
                          className="w-full bg-zinc-50 dark:bg-zinc-800 border border-outline-variant/30 rounded-lg p-2.5 pr-16 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        <span className="absolute right-3 top-2.5 text-[10px] font-bold text-zinc-400">UPI ID</span>
                      </div>
                    </div>
                  )}

                  {selectedMethod === 'netbanking' && (
                    <div className="space-y-3 text-left">
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-bold mb-2">Popular Banks</p>
                      <div className="grid grid-cols-2 gap-2">
                        {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'].map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            className={`py-3 px-3 rounded-lg border text-left text-xs font-semibold truncate transition-all cursor-pointer ${
                              selectedBank === bank
                                ? 'border-blue-600 bg-blue-50/10 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400'
                                : 'border-outline-variant/20 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                            }`}
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Secure Action Button */}
              <div className="space-y-3 pt-4 border-t border-outline-variant/25">
                <button
                  onClick={handleMockPaymentSuccess}
                  disabled={isPlacingOrder}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 text-sm"
                >
                  {isPlacingOrder ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">lock</span>
                      <span>Pay ₹{total.toFixed(2)} (Simulate Success)</span>
                    </>
                  )}
                </button>
                <div className="text-[10px] text-zinc-400 text-center leading-relaxed font-sans">
                  This transaction is processed via a verified secure sandbox loop.
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
