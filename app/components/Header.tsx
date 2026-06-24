'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { Logo } from './Logo';

export const Header: React.FC = () => {
  const { cart, setIsCartOpen, user, logout, storeLocation, detectLocation, favorites } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favoritesCount = favorites?.length || 0;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);



  const handleAccountClick = () => {
    if (user) {
      setIsDropdownOpen(!isDropdownOpen);
    } else {
      router.push('/login');
    }
  };

  const handleLogoutClick = () => {
    logout();
    setIsDropdownOpen(false);
    router.push('/logout');
  };



  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md shadow-sm dark:bg-surface-container">
      <div className="flex flex-col w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-4">
        {/* Main Header bar */}
        <div className="flex items-center justify-between gap-md">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-all duration-300 hover:scale-105 active:scale-95 shrink-0 select-none stitch-glow-line pb-1">
            <Logo width={150} height={45} />
          </Link>



          {/* Utilities */}
          <div className="flex items-center gap-md relative">
            {/* Store Location */}
            <button 
              onClick={detectLocation}
              className="hidden lg:flex items-center gap-xs text-on-surface-variant hover:text-primary transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              title="Click to refresh location"
            >
              <span className="material-symbols-outlined text-primary">location_on</span>
              <span className="font-label-md text-label-md font-semibold">
                {storeLocation}
              </span>
            </button>

            {/* Wishlist */}
            <Link
              href="/favorites"
              className="p-2 hover:bg-surface-container-high rounded-full transition-all duration-300 text-on-surface-variant hover:text-primary hover:scale-110 active:scale-90 cursor-pointer flex items-center justify-center relative"
              title="View Favorites"
            >
              <span className="material-symbols-outlined">favorite</span>
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <Link
              href="/cart"
              className="flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full font-label-md hover:scale-105 hover:shadow-md transition-all duration-300 active:scale-95 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="hidden sm:inline">Cart</span>
              <span className="bg-white/30 px-2 rounded-full text-xs font-bold">
                {cartCount}
              </span>
            </Link>

            {/* Account Profile / Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={handleAccountClick}
                className="flex items-center gap-2 text-on-surface-variant font-label-md hover:text-primary transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden border border-outline-variant/50 flex items-center justify-center">
                  {user ? (
                    <img
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZoNNIfN-_4xx1tnc_0Ycd5Uu2YlgtTA8Ho4vHBWi3sHGSSldH6sPvQ8kZBR39vVVKjtoW_f0WMeISjMtjTQmG_W3ahjiAsOaNtjjQFDNROPjzukVe2HUTN2TZmgsT9UHbdo_kmEnC53ooXhVXqN_snScCMKFDfMorqMvT29GgpgvBl2BW_GNNYkjMfaWe8M8xLtvXe0jV-Wr5jPoivFCG3dvPmu8WIw6O3jDzJ57veUSyKdjOG3qoFluvA9I-16CJV4WhvmJ-Sdw"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-[20px]">account_circle</span>
                  )}
                </div>
                <span className="hidden lg:inline">{user ? 'Account' : 'Sign In'}</span>
              </button>

              {/* Account Dropdown Modal */}
              {isDropdownOpen && user && (
                <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-surface-dim rounded-2xl shadow-xl border border-outline-variant/35 p-md space-y-sm z-50 text-left">
                  <div className="flex items-center gap-sm pb-sm border-b border-outline-variant/30">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                      <img
                        alt="User Profile"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZoNNIfN-_4xx1tnc_0Ycd5Uu2YlgtTA8Ho4vHBWi3sHGSSldH6sPvQ8kZBR39vVVKjtoW_f0WMeISjMtjTQmG_W3ahjiAsOaNtjjQFDNROPjzukVe2HUTN2TZmgsT9UHbdo_kmEnC53ooXhVXqN_snScCMKFDfMorqMvT29GgpgvBl2BW_GNNYkjMfaWe8M8xLtvXe0jV-Wr5jPoivFCG3dvPmu8WIw6O3jDzJ57veUSyKdjOG3qoFluvA9I-16CJV4WhvmJ-Sdw"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface text-sm">{user.name}</h4>
                      <p className="text-on-surface-variant text-xs">{user.email}</p>
                    </div>
                  </div>

                  <div className="space-y-xs text-xs text-on-surface-variant">
                    <p className="font-semibold text-on-surface">Delivery Address:</p>
                    <p>{user.address}</p>
                    <p>{user.city}, {user.zip}</p>
                    <p className="mt-1">Phone: {user.phone}</p>
                  </div>

                  <div className="pt-sm flex flex-col gap-xs">
                    {user.role === 'shopkeeper' && (
                      <Link
                        href="/shopkeeper"
                        onClick={() => setIsDropdownOpen(false)}
                        className="text-center w-full py-2 bg-secondary/15 text-secondary font-bold rounded-lg text-xs hover:bg-secondary/25 transition-all"
                      >
                        Shopkeeper Dashboard
                      </Link>
                    )}
                    <Link
                      href="/checkout"
                      onClick={() => setIsDropdownOpen(false)}
                      className="text-center w-full py-2 bg-primary/10 text-primary font-bold rounded-lg text-xs hover:bg-primary/20 transition-all"
                    >
                      Checkout Page
                    </Link>
                    <button
                      onClick={handleLogoutClick}
                      className="w-full py-2 bg-error/10 text-error font-bold rounded-lg text-xs hover:bg-error/25 transition-all cursor-pointer text-center"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>



        {/* Categories Bar */}
        <nav className="flex items-center gap-lg mt-4 overflow-x-auto hide-scrollbar border-t border-outline-variant/20 pt-2">
          <Link
            href="/produce"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname.startsWith('/produce')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Produce
          </Link>
          <Link
            href="/category/dairy"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname === '/category/dairy'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Dairy
          </Link>
          <Link
            href="/category/meat"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname === '/category/meat'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Meat
          </Link>
          <Link
            href="/category/bakery"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname === '/category/bakery'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Bakery
          </Link>
          <Link
            href="/category/frozen"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname === '/category/frozen'
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Frozen
          </Link>
          <Link
            href="/pantry"
            className={`font-label-md text-label-md whitespace-nowrap pb-1 transition-all duration-300 hover:scale-105 active:scale-95 ${
              pathname.startsWith('/pantry')
                ? 'text-primary font-bold border-b-2 border-primary'
                : 'text-on-surface-variant font-medium hover:text-primary'
            }`}
          >
            Pantry
          </Link>
        </nav>
      </div>
    </header>
  );
};
