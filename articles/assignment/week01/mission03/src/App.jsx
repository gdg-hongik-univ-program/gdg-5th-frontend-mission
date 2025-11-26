import './index.css';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Content from './components/Content';
import PurchaseButton from './components/PurchaseButton';
import CategoryFilter from './components/CategoryFilter';
import PriceFilter from './components/PriceFilter';
import ProductSort from './components/ProductSort';
import Admin from './Admin';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/Home';

function App() {
  const [pageNum, setPageNum] = useState(0);
  return (
    <BrowserRouter>
    <div className="min-h-screen bg-white relative">
      <Routes>
      {/* <Navbar pageNum={pageNum} setPageNum={setPageNum} /> */}
      <Route path="/" element={<Home />} />
      {/* {pageNum === 0 && <Content/>}
      {pageNum === 1 && <CategoryFilter />}
      {pageNum === 2 && <PriceFilter />}
      {pageNum === 3 && <ProductSort />}
      <PurchaseButton /> */}
      <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;