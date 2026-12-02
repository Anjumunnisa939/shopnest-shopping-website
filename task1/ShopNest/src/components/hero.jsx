import React from 'react';

const Hero = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="relative w-full overflow-hidden bg-linear-to-br from-[#f8f6ff] via-[#f1edff] to-[#e9e1ff] px-6 py-16 md:py-24"
      >
        {/* Background Decorations */}
        <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 md:flex-row">

          {/* Left Content */}
          <div className="w-full text-center md:w-1/2 md:text-left">

            <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
              ✨ New Collection 2026
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-950 md:text-6xl lg:text-7xl">
              Shop Smarter,
              <span className="block bg-linear-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Live Better
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-gray-600 md:mx-0 md:text-lg">
              Discover amazing products at unbeatable prices.
              From stylish handbags to trendy fashion, electronics
              and accessories, find everything you love in one place.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">

              <a
                href="#categories"
                className="rounded-full bg-linear-to-r from-violet-700 to-purple-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-purple-300/40 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Shop Now →
              </a>

              <a
                href="#products"
                className="rounded-full border border-purple-200 bg-white/70 px-8 py-3.5 font-semibold text-purple-700 transition hover:bg-purple-100"
              >
                Explore Products
              </a>

            </div>

            {/* Trust Indicators */}
            <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-gray-600 md:justify-start">

              <div>
                <p className="text-xl font-bold text-gray-900">10K+</p>
                Happy Customers
              </div>

              <div>
                <p className="text-xl font-bold text-gray-900">500+</p>
                Products
              </div>

              <div>
                <p className="text-xl font-bold text-gray-900">4.9 ★</p>
                Customer Rating
              </div>

            </div>
          </div>

          {/* Right Product Showcase */}
          <div className="relative flex w-full items-center justify-center md:w-1/2">

            {/* Background Circle */}
            <div className="absolute h-80 w-80 rounded-full bg-violet-300/40 blur-sm md:h-[500px] md:w-[500px]" />

            <div className="relative flex h-[420px] w-full max-w-xl items-center justify-center md:h-[560px]">

              {/* Main Handbag */}
              <div className="relative z-10 flex h-72 w-72 items-center justify-center rounded-full bg-white/50 shadow-xl shadow-purple-200/30 md:h-96 md:w-96">

                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=90"
                  alt="Stylish handbag"
                  className="h-[85%] w-[85%] object-contain drop-shadow-2xl transition duration-500 hover:scale-110"
                />

              </div>

              {/* Shoes */}
              <div className="absolute left-0 top-5 z-20 w-28 rounded-2xl border border-white bg-white p-2 shadow-xl md:left-2 md:top-8 md:w-36">

                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
                  alt="Red sneakers"
                  className="h-20 w-full rounded-xl object-cover md:h-24"
                />

                <p className="mt-2 truncate text-xs font-bold text-gray-900">
                  Trendy Sneakers
                </p>

                <p className="text-xs font-bold text-violet-600">$79.99</p>
              </div>

              {/* Watch */}
              <div className="absolute right-0 top-10 z-20 w-28 rounded-2xl border border-white bg-white p-2 shadow-xl md:top-12 md:w-36">

                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
                  alt="Modern watch"
                  className="h-20 w-full rounded-xl object-cover md:h-24"
                />

                <p className="mt-2 truncate text-xs font-bold text-gray-900">
                  Smart Watch
                </p>

                <p className="text-xs font-bold text-violet-600">$129.99</p>
              </div>

              {/* Headphones */}
              <div className="absolute bottom-5 left-0 z-20 w-28 rounded-2xl border border-white bg-white p-2 shadow-xl md:bottom-10 md:left-2 md:w-36">

                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
                  alt="Wireless headphones"
                  className="h-20 w-full rounded-xl object-cover md:h-24"
                />

                <p className="mt-2 truncate text-xs font-bold text-gray-900">
                  Headphones
                </p>

                <p className="text-xs font-bold text-violet-600">$149.99</p>
              </div>

              {/* Backpack */}
              <div className="absolute bottom-5 right-0 z-20 w-28 rounded-2xl border border-white bg-white p-2 shadow-xl md:bottom-10 md:w-36">

                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
                  alt="Travel backpack"
                  className="h-20 w-full rounded-xl object-cover md:h-24"
                />

                <p className="mt-2 truncate text-xs font-bold text-gray-900">
                  Travel Backpack
                </p>

                <p className="text-xs font-bold text-violet-600">$49.99</p>
              </div>

              {/* Discount Badge */}
              <div className="absolute right-1 top-[42%] z-30 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-linear-to-br from-violet-700 to-purple-900 text-center text-white shadow-xl md:-right-2 md:h-24 md:w-24">

                <span className="text-[10px] font-medium">Up to</span>
                <span className="text-2xl font-extrabold">50%</span>
                <span className="text-[10px] font-semibold">OFF</span>

              </div>

              {/* Trending Label */}
              <div className="absolute left-1/2 top-1 z-30 -translate-x-1/2 rounded-full bg-violet-700 px-5 py-2 text-xs font-bold text-white shadow-lg">
                ✨ Trending Products
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Hero;