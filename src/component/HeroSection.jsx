import React from "react";

const HeroSection = () => {
  return (
    <div className="">
      {/* Text container */}
      <div className="relative bg-[url('https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/home-hero-bg.jpg')] bg-center bg-no-repeat bg-cover h-screen text-white ">
        <div className="absolute inset-0 bg-black/65"> </div>

        <div className=" pt-44 relative z-50 text-center">
          <h1 className="font-bold leading-normal text-[60px]">
            Timeless Fashion for the <br /> Modern Wardrobe
          </h1>

          <p className="mb-10">
            Discover timeless fashion for Men, Women, and Kids – crafted for{" "}
            <br /> comfort, designed for confidence.
          </p>

          <span className="bg-red-600 cursor-pointer rounded-full px-6 py-3">
            EXPLORE THE SELECTION
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

{
  /* Text container */
}
<div className="relative bg-[url('https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/home-hero-bg.jpg')] bg-center bg-no-repeat bg-cover h-screen text-white ">
  <div className="absolute inset-0 bg-black/65"> </div>

  <div className=" pt-44 relative z-50 text-center">
    <h1 className="font-bold leading-normal text-[60px]">
      Timeless Fashion for the <br /> Modern Wardrobe
    </h1>

    <p className="mb-10">
      Discover timeless fashion for Men, Women, and Kids – crafted for <br />{" "}
      comfort, designed for confidence.
    </p>

    <span className="bg-red-600 cursor-pointer rounded-full px-6 py-3">
      EXPLORE THE SELECTION
    </span>
  </div>
</div>;
