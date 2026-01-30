import React from 'react';

function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 text-center mb-16">
          About us
        </h1>
        
        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
          <p>
            We are the founders of QuickBuy, a team of passionate university students who had the opportunity 
            to complete our internship at Ethronics. During our internship, we combined our skills and creativity 
            to build this e-commerce platform from the ground up.
          </p>
          
          <p>
            QuickBuy was designed with the goal of making online shopping fast, simple, and enjoyable. Our 
            platform allows users to browse products, make purchases easily, and stay updated with the latest 
            deals—all in one place.
          </p>
          
          <p>
            As young innovators, we see QuickBuy not just as a project, but as a stepping stone to expand and 
            grow in the e-commerce space. Every feature we implement reflects our commitment to 
            convenience, reliability, and user satisfaction.
          </p>
          
          <p>
            Our journey with Ethronics inspired us to turn ideas into real solutions, and QuickBuy is the result of 
            that hands-on experience. We look forward to continuously improving the platform and delivering a 
            better shopping experience for everyone.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;