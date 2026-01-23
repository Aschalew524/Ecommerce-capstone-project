import heroImg from '../assets/Hero-image_.png';

function Hero() {
  return (
    <section className="flex flex-row items-center py-12 md:py-35 bg-white">
      {/* Image sticks to the left edge */}
      <img
        src={heroImg}
        alt="Shopping illustration"
        className="h-48 w-48 md:h-84 md:w-84 object-contain flex-shrink-0 -ml-4 md:-ml-16"
      />
      
      {/* Text content */}
      <div className="ml-6 md:ml-60">
        <h1 className="text-2xl md:text-3xl font-bold max-w-2xl leading-snug">
          QuickBuy helps you discover the right products in less time with
          personalized <span className="text-orange-500">recommendations</span>{" "}
          tailored just for you.
        </h1>
        <p className="text-gray-500 mt-4 max-w-xl">
          QuickBuy recommends the products you're most likely to love, based on
          your interests and habits—making every visit feel personal.
        </p>
      </div>
    </section>
  );
}

export default Hero;
