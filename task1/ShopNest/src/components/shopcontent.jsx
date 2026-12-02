
import React from 'react';

const categories = [
  { name: 'Electronics', icon: '💻', color: 'bg-blue-100' },
  { name: 'Fashion', icon: '👕', color: 'bg-emerald-100' },
  { name: 'Home & Living', icon: '🛋️', color: 'bg-orange-100' },
  { name: 'Beauty', icon: '💄', color: 'bg-pink-100' },
  { name: 'Sports', icon: '⚽', color: 'bg-sky-100' },
  { name: 'More', icon: '•••', color: 'bg-purple-100' },
];

const products = [
  {
    id: 1,
    name: 'Nike Air Max Shoes',
    category: 'Fashion',
    price: 99.99,
    oldPrice: 129.99,
    rating: 4.5,
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
  {
    id: 2,
    name: 'Apple Watch Series 9',
    category: 'Electronics',
    price: 399.00,
    oldPrice: 449.00,
    rating: 4.7,
    reviews: 856,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    id: 3,
    name: 'Travel Backpack',
    category: 'Accessories',
    price: 49.99,
    oldPrice: 74.99,
    rating: 4.4,
    reviews: 734,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  },
  {
    id: 4,
    name: 'Sony Headphones',
    category: 'Electronics',
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.6,
    reviews: 620,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
];

const ShopContent = () => {
  const [cart, setCart] = React.useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <main className="w-full bg-white">

      {/* SHOP BY CATEGORY */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Shop by Category
          </h2>

          <a href="#products" className="text-sm font-bold text-violet-700 hover:text-purple-900">
            View All →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

          {categories.map((category) => (
            <a
              href="#products"
              key={category.name}
              className={`${category.color} flex min-h-28 flex-col items-center justify-center rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <span className="text-4xl">
                {category.icon}
              </span>

              <span className="mt-3 text-sm font-semibold text-gray-800">
                {category.name}
              </span>
            </a>
          ))}

        </div>
      </section>


      {/* FEATURED PRODUCTS */}
      <section id="products" className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold text-violet-600">
              Handpicked for you
            </p>

            <h2 className="text-2xl font-extrabold text-gray-900">
              Featured Products
            </h2>
          </div>

          <a
            href="#products"
            className="text-sm font-bold text-violet-700 hover:text-purple-900"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Product Image */}
              <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-50 p-5">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                />

                <button
                  type="button"
                  aria-label="Add to wishlist"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-gray-500 shadow-sm transition hover:text-red-500"
                >
                  ♡
                </button>

                <span className="absolute left-4 top-4 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                  Featured
                </span>

              </div>

              {/* Product Details */}
              <div className="p-5">

                <p className="text-xs font-medium text-gray-400">
                  {product.category}
                </p>

                <h3 className="mt-1 truncate text-base font-bold text-gray-900">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-amber-500">
                    ★ {product.rating}
                  </span>

                  <span className="text-xs text-gray-400">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2">

                  <span className="text-lg font-extrabold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>

                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full rounded-xl bg-violet-700 py-3 text-sm font-bold text-white transition hover:bg-violet-800 active:scale-95"
                >
                  🛒 Add to Cart
                </button>

              </div>
            </div>
          ))}

        </div>

        <p className="mt-5 text-right text-sm text-gray-500">
          Items in cart: {cart.length}
        </p>

      </section>


      {/* DISCOUNT BANNER */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-linear-to-r from-violet-700 via-purple-600 to-fuchsia-400 px-8 py-10 text-white md:flex-row md:px-12">

          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 text-center md:text-left">

            <h2 className="text-3xl font-extrabold md:text-4xl">
              Get 20% OFF
            </h2>

            <p className="mt-2 text-white/90">
              On your first order. Don't miss out!
            </p>

          </div>

          <a
            href="#products"
            className="relative z-10 rounded-full bg-white px-8 py-3 font-bold text-violet-700 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
          >
            Shop Now →
          </a>

          <div className="absolute bottom-0 right-36 text-6xl opacity-20">
            🛍️
          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="bg-[#11152f] text-white">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a href="#home" className="text-2xl font-extrabold">
              🛍️ ShopNest
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Shop Smart. Live Better.
              Discover amazing products and enjoy
              a wonderful shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-bold">Quick Links</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#categories" className="hover:text-white">Shop</a></li>
              <li><a href="#products" className="hover:text-white">About</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 font-bold">Our Services</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>Free Shipping</li>
              <li>Easy Returns</li>
              <li>Secure Payment</li>
              <li>24/7 Support</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-5 font-bold">Follow Us</h3>

            <div className="flex gap-3">
              {['f', '◎', '▶', '𝕏'].map((social) => (
                <a
                  href="#contact"
                  key={social}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-700 font-bold transition hover:-translate-y-1 hover:bg-purple-500"
                >
                  {social}
                </a>
              ))}
            </div>

            <p className="mt-5 text-sm text-gray-400">
              Stay connected for latest offers and updates.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-5 text-xs text-gray-400 md:flex-row">

            <p>© 2026 ShopNest. All rights reserved.</p>

            <div className="flex gap-5">
              <a href="#privacy" className="hover:text-white">Privacy Policy</a>
              <a href="#terms" className="hover:text-white">Terms & Conditions</a>
            </div>

          </div>
        </div>

      </footer>

    </main>
  );
};

export default ShopContent;
