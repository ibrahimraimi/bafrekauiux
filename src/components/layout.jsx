import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";
import ShopBtn from "../footer/shop-button";

const Layout = () => {
  const { pathname } = useLocation();

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return (
    <div className="relative flex flex-col">
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <ShopBtn />
    </div>
  );
};

export default Layout;
