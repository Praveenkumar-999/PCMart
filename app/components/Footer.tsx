'use client';

import React, { useState } from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setJoined(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-surface-container-highest dark:bg-surface-container mt-auto py-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-lg items-start pb-xl text-center">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-md flex flex-col items-center">
            <div className="flex items-center justify-center select-none">
              <Logo width={150} height={45} />
            </div>
            <p className="text-on-surface-variant font-body-md text-base w-full text-center leading-relaxed">
              Efficiency in every aisle, freshness at every door. Your premium local grocery partner. Sourced directly from local farms.
            </p>
            <div className="flex gap-4 justify-center">
              <a href="#" className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:text-primary transition-colors">
                <span className="material-symbols-outlined">face_nod</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:text-primary transition-colors">
                <span className="material-symbols-outlined">camera</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:text-primary transition-colors">
                <span className="material-symbols-outlined">brand_family</span>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-3 grid grid-cols-3 gap-base text-center">
            <div className="flex flex-col gap-base items-center">
              <p className="font-label-md text-on-surface uppercase tracking-wider mb-2 text-center">Shop</p>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Store Locator</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Delivery Info</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Weekly Ad</a>
            </div>
            <div className="flex flex-col gap-base items-center">
              <p className="font-label-md text-on-surface uppercase tracking-wider mb-2 text-center">Company</p>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Nutrition</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Sustainability</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Careers</a>
            </div>
            <div className="flex flex-col gap-base items-center">
              <p className="font-label-md text-on-surface uppercase tracking-wider mb-2 text-center">Support</p>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Contact Us</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Privacy Policy</a>
              <a className="text-on-surface-variant hover:text-primary transition-all hover:underline font-label-sm text-center" href="#">Terms</a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 bg-white/50 dark:bg-black/10 p-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center">
            <span className="font-bold text-on-surface block mb-1 text-center">Stay Fresh</span>
            <p className="text-label-sm text-on-surface-variant mb-4 text-center">Get weekly deals and fresh organic recipes directly in your inbox.</p>
            {joined ? (
              <p className="text-primary font-bold text-label-sm text-center">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2 w-full justify-center">
                <input
                  className="px-4 py-2 rounded-lg border border-outline-variant bg-white focus:ring-primary focus:border-primary text-label-sm outline-none w-full"
                  placeholder="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-label-sm hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-lg border-t border-outline-variant/30 flex flex-col items-center justify-center gap-md text-center">
          <p className="text-on-surface-variant font-label-sm text-center">
            © 2026 PCMart Supermarkets. Freshness &amp; Efficiency Delivered. All rights reserved.
          </p>
          <div className="flex gap-md justify-center">
            <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
            <span className="material-symbols-outlined text-on-surface-variant">payments</span>
            <span className="material-symbols-outlined text-on-surface-variant">account_balance_wallet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
