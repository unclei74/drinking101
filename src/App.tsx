import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import WhatIs from "./pages/WhatIs";
import HowTo from "./pages/HowTo";
import WhereIs from "./pages/WhereIs";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/what-is" element={<WhatIs />} />
        <Route path="/how-to" element={<HowTo />} />
        <Route path="/where-is" element={<WhereIs />} />
      </Routes>
      <Footer />
    </>
  );
}
