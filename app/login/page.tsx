'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { Logo } from '../components/Logo';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useCart();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    setTimeout(() => {
      const success = login(email);
      setIsSubmitting(false);
      if (success) {
        // Check role and redirect accordingly
        const savedUserStr = localStorage.getItem('pcmart_user');
        if (savedUserStr) {
          try {
            const savedUser = JSON.parse(savedUserStr);
            if (savedUser.role === 'shopkeeper') {
              router.push('/shopkeeper');
              return;
            }
          } catch (e) {
            console.error(e);
          }
        }
        router.push('/');
      } else {
        setError('This email is not registered. Please sign up first!');
      }
    }, 800);
  };

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex items-center justify-center overflow-hidden relative">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Login Container */}
      <main className="relative z-10 w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-0 lg:h-[700px] bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl mx-margin-mobile md:mx-margin-desktop border border-outline-variant/20">
        {/* Left Side: Login Form */}
        <section className="lg:col-span-5 flex flex-col p-lg md:p-xl justify-center">
          {/* Brand Logo */}
          <Link href="/" className="mb-xl flex items-center hover:opacity-90 select-none">
            <Logo width={180} height={54} />
          </Link>

          <div className="space-y-sm mb-lg">
            <h2 className="font-headline-lg text-3xl font-bold text-on-surface stitch-glow-line pb-1 inline-block">Welcome back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Access your fresh essentials and local deals.
            </p>
          </div>

          {error && (
            <div className="mb-md p-3 bg-error/10 text-error border border-error/20 rounded-xl text-sm font-semibold">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-md" onSubmit={handleSubmit}>
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="email">
                Email Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  mail
                </span>
                <input
                  className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant ml-1 font-semibold" htmlFor="password">
                Password
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  lock
                </span>
                <input
                  className="w-full pl-12 pr-12 py-4 bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 rounded-xl transition-all duration-200 text-body-md outline-none text-on-surface"
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors cursor-pointer"
                  type="button"
                >
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-xs text-sm">
              <label className="flex items-center gap-base cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-sm text-primary border-outline-variant focus:ring-primary cursor-pointer"
                />
                <span className="font-label-md text-on-surface-variant group-hover:text-on-surface transition-colors">
                  Remember me
                </span>
              </label>
              <a className="font-label-md text-primary hover:text-on-primary-fixed-variant transition-colors" href="#">
                Forgot Password?
              </a>
            </div>

            <button
              className="w-full py-4 bg-secondary-container hover:bg-secondary text-white font-label-md text-[16px] rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-base group cursor-pointer font-bold"
              type="submit"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </form>

          <div className="mt-lg pt-lg border-t border-outline-variant text-center text-sm">
            <p className="font-body-md text-on-surface-variant">
              Don't have an account?
              <Link className="text-primary font-label-md hover:underline decoration-2 underline-offset-4 ml-1 font-bold" href="/signup">
                Sign Up
              </Link>
            </p>
          </div>
        </section>

        {/* Right Side: Lifestyle Image Section */}
        <section className="hidden lg:block lg:col-span-7 relative bg-primary-container">
          <div className="absolute inset-0 overflow-hidden">
            <img
              className="w-full h-full object-cover hero-image-container scale-105"
              alt="Grocery basket overflowing with leafy vegetables"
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
                Freshness Guaranteed
              </h3>
              <p className="font-body-md text-label-md text-on-surface-variant text-xs">
                Hand-picked daily from local sustainable farms.
              </p>
            </div>
          </div>
          {/* Atmospheric Overlay Text */}
          <div className="absolute top-lg right-lg text-right">
            <div className="inline-flex items-center gap-xs px-sm py-xs bg-secondary-container text-white rounded-full font-label-sm shadow-md mb-base font-semibold text-xs">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>15-min Delivery Available</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
