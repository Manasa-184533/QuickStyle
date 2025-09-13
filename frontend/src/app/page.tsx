import Image from "next/image";
import Link from "next/link";
import LocationAccess from "../components/LocationAccess";
import DashboardLink from "../components/DashboardLink";
import SellerNavLink from "../components/SellerNavLink";
import SellerFooterLink from "../components/SellerFooterLink";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                QuickStyle
              </Link>
            </div>

            {/* Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link href="/" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
                  Home
                </Link>
                <Link href="/shop" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Shop
                </Link>
                <Link href="/categories" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Categories
                </Link>
                <Link href="/about" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Contact
                </Link>
                <SellerNavLink />
                <DashboardLink />
                <LocationAccess />
              </div>
            </div>

            {/* Cart */}
            <div className="flex items-center">
              <button className="text-gray-600 hover:text-gray-900 p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section - 30 Minute Delivery Focus */}
      <section className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white overflow-hidden qs-hero">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Lightning Fast Badge */}
            <div className="inline-flex items-center bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm mb-6">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              LIGHTNING FAST DELIVERY
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-yellow-300">30 Minutes</span><br />
              Fashion Delivery
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              India's first <strong>30-minute fashion delivery</strong> service! Get your favorite clothes delivered faster than you can decide what to wear.
            </p>

            {/* Removed key feature pills */}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/shop"
                className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
              >
                🚀 Order in 30 Min
              </Link>
              <Link
                href="/track"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
              >
                📍 Check Delivery Area
              </Link>
            </div>

            {/* Delivery Timer Visual */}
            <div className="mt-12 flex justify-center">
              <div className="bg-white bg-opacity-20 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-6xl font-bold text-yellow-300 mb-2">30:00</div>
                <div className="text-lg font-medium">Average Delivery Time</div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated delivery icons */}
        <div className="absolute top-20 left-10 animate-bounce">
          <div className="text-4xl">🏍️</div>
        </div>
        <div className="absolute bottom-20 right-10 animate-pulse">
          <div className="text-4xl">👕</div>
        </div>
      </section>

      {/* How It Works - 30 Min Delivery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How 30-Minute Delivery Works</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Revolutionary hyperlocal fashion delivery powered by AI inventory management and lightning-fast logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">1. Set Location</h3>
              <p className="text-gray-600 text-sm">Enable location or search your area to see available products nearby</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👕</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Browse & Order</h3>
              <p className="text-gray-600 text-sm">Choose from local inventory - only items available for 30-min delivery</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏍️</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Lightning Pickup</h3>
              <p className="text-gray-600 text-sm">Our delivery partner picks up from the nearest micro-fulfillment center</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎉</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">4. 30-Min Delivery</h3>
              <p className="text-gray-600 text-sm">Delivered to your doorstep in 30 minutes or it's free!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products - Quick Delivery Focus */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              <span className="text-orange-600">30-Minute</span> Fashion Collection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trending styles available for ultra-fast delivery. Perfect for last-minute plans or instant style upgrades!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product Card 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative">
              <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                30 MIN ⚡
              </div>
              <div className="aspect-square bg-gray-200 flex items-center justify-center">
                {process.env.NEXT_PUBLIC_FEATURED_IMAGE_URL ? (
                  <Image
                    src={process.env.NEXT_PUBLIC_FEATURED_IMAGE_URL}
                    alt="Featured product"
                    width={600}
                    height={600}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-gray-400">Product Image</span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Elegant Silk Dress</h3>
                <p className="text-gray-600 mb-2">Perfect for last-minute dinner plans</p>
                <div className="flex items-center text-sm text-green-600 mb-4">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Available in 30 min
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">₹2,999</span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative">
              <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                30 MIN ⚡
              </div>
              <div className="aspect-square bg-gray-200 flex items-center justify-center">
                {process.env.NEXT_PUBLIC_FEATURED_IMAGE_URL_2 ? (
                  <Image
                    src={process.env.NEXT_PUBLIC_FEATURED_IMAGE_URL_2}
                    alt="Featured product 2"
                    width={600}
                    height={600}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-gray-400">Product Image</span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Chic Summer Top</h3>
                <p className="text-gray-600 mb-2">Instant style upgrade for any outfit</p>
                <div className="flex items-center text-sm text-green-600 mb-4">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Available in 30 min
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">₹1,299</span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative">
              <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                30 MIN ⚡
              </div>
              <div className="aspect-square bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Product Image</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Classic Denim Jeans</h3>
                <p className="text-gray-600 mb-2">Emergency wardrobe essential</p>
                <div className="flex items-center text-sm text-green-600 mb-4">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Available in 30 min
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">₹1,999</span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative">
              <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                30 MIN ⚡
              </div>
              <div className="aspect-square bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400">Product Image</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Statement Necklace</h3>
                <p className="text-gray-600 mb-2">Complete your look instantly</p>
                <div className="flex items-center text-sm text-green-600 mb-4">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Available in 30 min
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-600">₹1,099</span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">QuickStyle</h3>
              <p className="text-gray-400">
                Your ultimate destination for modern fashion and style.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/shop" className="hover:text-white">Shop</Link></li>
                <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <SellerFooterLink />
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
                <li><Link href="/shipping" className="hover:text-white">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white">Returns</Link></li>
                <li><Link href="/size-guide" className="hover:text-white">Size Guide</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 QuickStyle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
