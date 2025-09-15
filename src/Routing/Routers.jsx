import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Gallery from "../Pages/Gallery";
import Product from "../Pages/Product";
import Carousel from "../Pages/Carousel";
import Category from "../Pages/Category";

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/carousel" replace />} />
      <Route path="/carousel" element={<Carousel />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/product" element={<Product />} />
      <Route path="/category" element={<Category />} />
    </Routes>
  );
};

export default Routers;
