import React from "react";
import { Outlet } from "react-router-dom";
import Seo from "../molecules/meta/Seo";
import Footer from "../organisms/layout/Footer";
import Header from "../organisms/layout/Header";

const Layout = () => {
  return (
    <>
      <Seo />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
