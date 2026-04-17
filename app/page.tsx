export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-900">AquaPro Equipment</h1>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-colors">
            Shop Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=1600&h=900&fit=crop" 
          alt="Beautiful aquarium" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/60"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Premium Fish Equipment<br />For Every Aquarist
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Professional-grade tanks, filters, and accessories to create the perfect aquatic environment
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
              Browse Equipment
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-900 transition-all">
              Free Guide
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-4xl font-bold text-center mb-4 text-gray-900">Shop By Category</h3>
        <p className="text-xl text-center text-gray-600 mb-12">Everything you need for a thriving aquarium</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Category 1 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl shadow-lg mb-4 aspect-square relative">
              <img 
                src="https://images.unsplash.com/photo-1520990269012-0a8e5a9f7b07?w=500&h=500&fit=crop" 
                alt="Aquarium Tanks" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h4 className="text-white text-2xl font-bold p-6">Aquarium Tanks</h4>
              </div>
            </div>
            <p className="text-gray-600 text-center">Premium glass & acrylic tanks</p>
          </div>

          {/* Category 2 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl shadow-lg mb-4 aspect-square relative">
              <img 
                src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=500&h=500&fit=crop" 
                alt="Filtration Systems" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h4 className="text-white text-2xl font-bold p-6">Filtration Systems</h4>
              </div>
            </div>
            <p className="text-gray-600 text-center">Advanced water purification</p>
          </div>

          {/* Category 3 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl shadow-lg mb-4 aspect-square relative">
              <img 
                src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=500&h=500&fit=crop" 
                alt="Fish & Accessories" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h4 className="text-white text-2xl font-bold p-6">Accessories & Decor</h4>
              </div>
            </div>
            <p className="text-gray-600 text-center">Create stunning underwater landscapes</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center mb-16 text-white">Why Choose AquaPro?</h3>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Premium Quality</h4>
              <p className="text-blue-100 text-lg">
                Only the best equipment from trusted manufacturers worldwide
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Best Prices</h4>
              <p className="text-blue-100 text-lg">
                Competitive pricing with price match guarantee
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Fast Shipping</h4>
              <p className="text-blue-100 text-lg">
                Free shipping on orders over $50. Get it within 2-3 days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-4xl font-bold text-center mb-4 text-gray-900">Bestselling Equipment</h3>
        <p className="text-xl text-center text-gray-600 mb-12">Trusted by thousands of aquarists worldwide</p>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop" 
              alt="Product" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h5 className="font-bold text-lg mb-2">Pro Filter 3000</h5>
              <p className="text-gray-600 text-sm mb-3">Advanced filtration system</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">$149</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1503528319142-ccaa80885a9a?w=400&h=300&fit=crop" 
              alt="Product" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h5 className="font-bold text-lg mb-2">LED Light Pro</h5>
              <p className="text-gray-600 text-sm mb-3">Full spectrum lighting</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">$89</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1551410224-699683e15636?w=400&h=300&fit=crop" 
              alt="Product" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h5 className="font-bold text-lg mb-2">Heater Elite</h5>
              <p className="text-gray-600 text-sm mb-3">Temperature control system</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">$59</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop" 
              alt="Product" 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h5 className="font-bold text-lg mb-2">Tank Starter Kit</h5>
              <p className="text-gray-600 text-sm mb-3">Complete aquarium setup</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">$299</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Your Aquarium Journey Today
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Join over 50,000 satisfied customers who trust AquaPro for their aquarium needs
          </p>
          <button className="bg-white text-blue-900 px-12 py-5 rounded-full font-bold text-xl hover:bg-blue-50 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105">
            Shop All Products →
          </button>
          <p className="text-blue-200 mt-6 text-sm">Free shipping on orders over $50 • 30-day money-back guarantee</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-4">AquaPro Equipment</h4>
              <p className="text-sm">Your trusted source for premium fish equipment since 2010.</p>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Shop</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Tanks</a></li>
                <li><a href="#" className="hover:text-white">Filters</a></li>
                <li><a href="#" className="hover:text-white">Accessories</a></li>
                <li><a href="#" className="hover:text-white">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-white font-semibold mb-4">Newsletter</h5>
              <p className="text-sm mb-4">Get exclusive deals and tips</p>
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm focus:outline-none focus:border-blue-500"
              />
              <button className="w-full mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-semibold">
                Subscribe
              </button>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 AquaPro Equipment. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
