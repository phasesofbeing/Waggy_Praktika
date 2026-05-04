import React, { useState, useContext, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { CartContext } from "../context/CartContext";
import { FavoritesContext } from "../context/FavoritesContext";
import { useSearch } from "../context/SearchContext";
import { products } from "../data/Products";

const SLIDE_TITLES = [
  "Best Destination <br /> For <span>Your Pets</span>",
  "Premium Quality <br /> For <span>Your Best Friend</span>",
  "Up to 30% Off <br /> On <span>First Order</span>"
];

const Main = () => {
  const [filter, setFilter] = useState("ALL");
  const { searchTerm } = useSearch();
  const [filtered, setFiltered] = useState(products);
  const { addToCart } = useContext(CartContext);
  const { addToFavorites, removeFromFavorites, isFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    let result = products;
    if (filter !== "ALL") result = result.filter(p => p.category.toUpperCase() === filter);
    if (searchTerm.trim()) result = result.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setFiltered(result);
  }, [filter, searchTerm]);

  return (
    <main className="main">
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__image">
              <img src="img/Img.png" alt="Dog" />
            </div>
            <div className="hero__content">
              <span className="hero__label">SAVE 10 - 20% OFF</span>
              <Swiper modules={[Pagination]} spaceBetween={40} slidesPerView={1} pagination={{ clickable: true }} loop>
                {SLIDE_TITLES.map((title, i) => (
                  <SwiperSlide key={i}>
                    <h1 className="hero__title" dangerouslySetInnerHTML={{ __html: title }} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <button className="btn">SHOP NOW →</button>
            </div>
          </div>
        </div>
      </section>

      <section className="products">
        <div className="container">
          <div className="products__top">
            <h1>Products</h1>
            <ul>
              {["ALL", "CAT", "DOG", "BIRD"].map(cat => (
                <li key={cat} className={filter === cat ? "active" : ""} onClick={() => setFilter(cat)}>{cat}</li>
              ))}
            </ul>
            <button className="btn">SHOP ALL →</button>
          </div>
          <div className="products__catalog">
            <div className="products__ctg">
              {filtered.map(product => (
                <div className="products-card" key={product.id}>
                  <div className="products-img"><img src={product.img} alt={product.title} /></div>
                  <div className="products-info">
                    <p>{product.title}</p>
                    <p><img src="img/star.svg" alt="star" /> {product.rating}</p>
                    <span className="cost">{product.price}</span>
                    <div className="products-btn__block">
                      <button className="products-button" onClick={() => addToCart(product)}>ADD TO CART</button>
                      <button className="products-favorite" onClick={() => isFavorite(product.id) ? removeFromFavorites(product.id) : addToFavorites(product)}>
                        {isFavorite(product.id) ? "❤️" : "♥"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="offer">
        <div className="offer__title">Get <span className="text_accent">20% Off</span> on <br />first Purchase</div>
        <form className="offer__form">
          <input type="email" placeholder="your email address" />
          <input type="text" placeholder="your Full Name" />
          <input type="text" placeholder="Message" />
          <button type="submit">Send Message</button>
        </form>
      </section>

      <section className="gallery">
        <div className="gallery__grid">
          <img src="img/gallery1.jpg" alt="gallery" />
          <img src="img/gallery2.png" alt="gallery" />
          <img src="img/gallery3.png" alt="gallery" />
          <img src="img/gallery4.jpg" alt="gallery" />
          <img src="img/gallery5.jpg" alt="gallery" />
          <img src="img/gallery6.png" alt="gallery" />
        </div>
      </section>
    </main>
  );
};

export default Main;