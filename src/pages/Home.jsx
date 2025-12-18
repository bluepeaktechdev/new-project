import React from "react";

import Discount from "../component/Discount";
import Navbar from "../component/Navbar";
import HeroSection from "../component/HeroSection";
import Arrivals from "../component/Arrivals";
import Card from "../component/Card";
import Category from "../component/Category";
import Seller from "../component/Seller";
import ExclusiveJackets from "../component/ExclusiveJackets";
import Newsletter from "../component/Newsletter";
import SummerSale from "../component/SummerSale";
import Testimonials from "../component/Testimonials";

const Home = () => {
  return (
    <div>
      <section className="selection:bg-red-600 selection:text-red">
        <Navbar />
        <Discount />
        <HeroSection />
        <Arrivals />
        <Category />
        <Seller />
        <ExclusiveJackets />
        <SummerSale />
        <Testimonials />
        <Newsletter />
      </section>
    </div>
  );
};

export default Home;
