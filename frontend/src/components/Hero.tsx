import React from 'react';
import ProductList from './ProductList';

// import heroImg from '../assets/Hero-image_.png';
const heroImg = 'https://via.placeholder.com/400x400?text=Shopping';

function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-row items-center justify-start py-8 md:py-12 bg-white min-h-[400px] px-4 md:px-8 lg:px-24">
        {/* Image sticks to the left edge */}
        <div className="flex-shrink-0">
          <img
            src={heroImg}
            alt="Shopping illustration"
            className="h-48 w-48 md:h-96 md:w-96 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Shopping';
            }}
          />
        </div>
        
        {/* Text content */}
        <div className="ml-6 md:ml-12 lg:ml-16 flex-1 max-w-2xl">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight">
            QuickBuy helps you discover the right products in less time with
            personalized <span className="text-orange-500">recommendations</span>{" "}
            tailored just for you.
          </h1>
          <p className="text-gray-500 mt-4 md:mt-6 text-base md:text-lg max-w-xl">
            QuickBuy recommends the products you're most likely to love, based on
            your interests and habits—making every visit feel personal.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-gray-50 py-12">
        <ProductList />
      </section>
    </>
  );
}

export default Hero;
