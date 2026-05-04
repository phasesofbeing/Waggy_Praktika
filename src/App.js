import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Cart from "./components/Cart";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import "./styles/style.scss";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
        <Footer />
        <CookieConsent />
      </div>
    </BrowserRouter>
  );
}

export default App;