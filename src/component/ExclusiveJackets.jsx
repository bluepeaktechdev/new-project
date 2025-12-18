import React from "react";

const ExclusiveJackets = () => {
  return (
    <section className="mt-20">
      <div className="h-screen flex">
        <div className="flex-1"></div>
        <div className="flex-1 bg-[#F7ECED]"></div>

        <img
          className="relative w-[70%] h-[90%] bottom-6"
          src="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/exclusive-jackets.jpg"
          alt="background"
        />
        <div className="space-y-6 rounded-2xl p-10 relative  right-5 top-[30%] bg-white w-[500px] h-[350px] ">
        <h2 className="font-bold text-2xl">
          The Exclusive Jackets - Starting at just $40
        </h2>
        <p className="text-lg">
          Crafted for comfort, designed for impact — this is the outerwear piece
          that’s redefining everyday style. Our best-selling jacket brings
          warmth, versatility, and edge to any outfit.
        </p>
        <button className="bg-[#FF334C] rounded-3xl px-5 py-3 text-white">
          Shop the Exclusive Jacket
        </button>
      </div>
      
      </div>
    </section>
  );
};

export default ExclusiveJackets;
