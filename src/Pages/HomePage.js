import React from 'react'
import Header from '../Components/Header/Header';
import Hero from '../Components/Hero/Hero';
import WhyShopWithUs from '../Components/WhyShopWithUs/WhyShopWithUs';
import Featured from '../Components/Featured/Featured';
import Categories from '../Components/Categories/Categories';
import HotCollections from '../Components/HotCollections/HotCollections';
import Testimonial from '../Components/Testimonial/Testimonial';
import Newsletter from '../Components/Newsletter/Newsletter';
import Footer from '../Components/Footer/Footer';

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <WhyShopWithUs />
      <Featured />
      <Categories />
      <HotCollections />
      <Testimonial />
      <Newsletter />
      <Footer />
    </>
  )
}

export default HomePage