import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Guide from "../components/pages/Guide";
import Home from "../components/pages/Home";
import Product from "../components/pages/Product";
import Layout from "../components/templates/Layout";

const Router = () => {
  return (
    <BrowserRouter basename="/store">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product/:handle" element={<Product />} />
          <Route path="guide" element={<Guide />} />
          <Route path="*" element={<p>ページが見つかりません</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
