'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { Logo } from '../components/Logo';

export default function SignupPage() {
  const router = useRouter();
  const { registerUser } = useCart();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [role, setRole] = useState<'customer' | 'shopkeeper'>('customer');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      registerUser({
        name,
        email,
        phone,
        address,
        city,
        zip,
        role
      });
      setIsSubmitting(false);
      setSuccessMsg('Account created successfully! Redirecting to sign in...');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    }, 800);
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex items-center justify-center overflow-y-auto py-10 relative">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-0 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl mx-margin-mobile md:mx-margin-desktop border border-outline-variant/20">
        {/* Left Side: Signup Form */}
        <section className="lg:col-span-6 flex flex-col p-lg md:p-xl justify-center">
          {/* Brand Logo */}
          <Link href="/" className="mb-lg flex items-center hover:opacity-90 select-none">
            <Logo width={180} height={54} />
          </Link>

          <div className="space-y-xs mb-lg">
            <h2 className="font-headline-lg text-3xl font-bold text-on-surface stitch-glow-line pb-1 inline-block">Create Account</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Provide your details below to set up your delivery preferences.
            </p>
          </div>

          {successMsg && (
            <div className="mb-md p-3 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-semibold">
              {successMsg}
            </div>
          )}

          {/* Signup Form */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-sm" onSubmit={handleSubmit}>
            {/* Role Selection Cards */}
            <div className="md:col-span-2 space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold">
                I want to register as a:
              </label>
              <div className="grid grid-cols-2 gap-sm">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`flex flex-col items-center justify-center p-md rounded-2xl border-2 transition-all cursor-pointer text-center ${
                    role === 'customer'
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-outline-variant hover:border-outline bg-transparent text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[32px] mb-xs">shopping_basket</span>
                  <span className="font-label-md font-bold text-sm">Customer</span>
                  <span className="text-[10px] opacity-80 mt-1">Order fresh items</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('shopkeeper')}
                  className={`flex flex-col items-center justify-center p-md rounded-2xl border-2 transition-all cursor-pointer text-center ${
                    role === 'shopkeeper'
                      ? 'border-secondary bg-secondary/5 text-secondary'
                      : 'border-outline-variant hover:border-outline bg-transparent text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[32px] mb-xs">storefront</span>
                  <span className="font-label-md font-bold text-sm">Shopkeeper</span>
                  <span className="text-[10px] opacity-80 mt-1">List & sell products</span>
                </button>
              </div>
            </div>

            <div className="space-y-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="name">
                Full Name
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="name"
                type="text"
                placeholder="Johnathan Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="email">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="password">
                Password
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="phone">
                Phone Number
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="address">
                Street Address (Address given by you only)
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="address"
                type="text"
                placeholder="123 Fresh Lane, Suite 400"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="city">
                City
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="city"
                type="text"
                placeholder="San Francisco"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="zip">
                Zip Code
              </label>
              <input
                className="w-full px-4 py-3 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                id="zip"
                type="text"
                placeholder="94107"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                required
              />
            </div>

            <div className="md:col-span-2 pt-sm">
              <button
                className="w-full py-4 bg-secondary-container hover:bg-secondary text-white font-label-md text-[16px] rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-base group cursor-pointer font-bold"
                type="submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Creating Account...' : 'Sign Up & Continue'}</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>

          <div className="mt-lg pt-md border-t border-outline-variant text-center text-sm">
            <p className="font-body-md text-on-surface-variant">
              Already have an account?
              <Link className="text-primary font-label-md hover:underline decoration-2 underline-offset-4 ml-1 font-bold" href="/login">
                Sign In
              </Link>
            </p>
          </div>
        </section>

        {/* Right Side: Lifestyle Image Section */}
        <section className="hidden lg:block lg:col-span-6 relative bg-primary-container">
          <div className="absolute inset-0 overflow-hidden">
            <img
              className="w-full h-full object-cover hero-image-container scale-105"
              alt="Grocery basket overflowing with vegetables"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvtfeUNa6_rRQjLzUeq6YguDD5IvHnOGWITH7DyywLK30bR3wx_dOV6_l7h05z_WR7Y5sui-ewaZBpSdNyqjZpmNKDFiCpSwP3QA-13m6sTtx78XEO6Fp-sgl0XjPay46gbXN-aNDgsITuUAp8jD9sz9soKoFQrZd5K4-RgnFIp2SRuCGB2y01Mgp5A4w1j896GH_e3iH955POrYnYJWgOA4EPnhoXlYIPJ3nDWBFCA9q-lfvNK1EGZQYzNsegKSUgizMYFlF7DBc"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
          {/* Floating Freshness Badge */}
          <div className="absolute bottom-lg left-lg right-lg glass-panel p-md rounded-2xl flex items-center gap-md border border-white/20">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>
            <div>
              <h3 className="font-label-md text-headline-md text-on-surface leading-tight font-bold">
                Join PCMart today
              </h3>
              <p className="font-body-md text-label-md text-on-surface-variant text-xs">
                Unlock 15-minute delivery and secure order management.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
