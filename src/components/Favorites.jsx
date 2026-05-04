import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContext";
import { CartContext } from "../context/CartContext";

const Favorites = () => {
  const navigate = useNavigate();
  const { favorites, removeFromFavorites, clearFavorites } = useContext(FavoritesContext);
  const { addToCart } = useContext(CartContext);

  if (!favorites.length) {
    return (
      <div className="favorites container empty-state">
        <h2>No favorites yet</h2>
        <p>Check Out The Main Page – We've Collected Some Products That You Might Like</p>
        <button className="shopping-btn" onClick={() => navigate("/")}>SHOPPING</button>
      </div>
    );
  }

  return (
    <div className="favorites container">
      <div className="page-header-bar">
        <h1>Favorites</h1>
        <button onClick={clearFavorites}>REMOVE ALL</button>
      </div>
      <div className="favorites-list">
        {favorites.map(item => (
          <div className="fav-item" key={item.id}>
            <div className="cart-item__info">
              <img src={item.img} alt={item.title} />
              <p>{item.title}</p>
            </div>
            <div className="cart-item__price">{item.price}</div>
            <div className="cart-item__actions">
              <button onClick={() => addToCart(item)}>ADD TO CART</button>
              <button onClick={() => removeFromFavorites(item.id)}>♥ remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;