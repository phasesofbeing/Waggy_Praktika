import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FavoritesContext } from "../context/FavoritesContext";

const CART_ICON = "/img/icon-store.png";
const PAW_ICON = "/img/icon-paw.png";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, removeSelected, getTotalPrice, getTotalItems } = useContext(CartContext);
  const { addToFavorites } = useContext(FavoritesContext);
  const [selected, setSelected] = useState([]);
  const toggleSelect = id => setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  const removeSelectedItems = () => { removeSelected(selected); setSelected([]); };

  const headerBar = (
    <div className="page-header-bar">
      <h1>Cart</h1>
      <div className="bulk-buttons">
        <button onClick={removeSelectedItems}>DELETE SELECTED ONES</button>
        <button onClick={clearCart}>DELETE ALL PRODUCTS</button>
      </div>
    </div>
  );

  if (!cart.length) {
    return (
      <div className="cart container">
        {headerBar}
        <div className="empty-cart-icons">
          <div className="paws-left">
            <img src={PAW_ICON} alt="paw" className="paw-icon paw-left-1" />
            <img src={PAW_ICON} alt="paw" className="paw-icon paw-left-2" />
          </div>
          <img src={CART_ICON} alt="empty cart" className="cart-icon-empty" />
          <div className="paws-right">
            <img src={PAW_ICON} alt="paw" className="paw-icon paw-right-1" />
            <img src={PAW_ICON} alt="paw" className="paw-icon paw-right-2" />
          </div>
        </div>
        <div className="empty-state">
          <h2>The Shopping Cart Is Empty</h2>
          <p>Check Out The Main Page – We've Collected Some Products That You Might Like</p>
          <button className="shopping-btn" onClick={() => navigate("/")}>SHOPPING</button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart container">
      {headerBar}
      <div className="cart-items-list">
        {cart.map(item => (
          <div className="cart-item-card" key={item.id}>
            <div className="cart-item-select">
              <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggleSelect(item.id)} />
            </div>
            <img src={item.img} alt={item.title} className="cart-item-img" />
            <div className="cart-item-details">
              <p className="cart-item-title">{item.title}</p>
              <p className="cart-item-price">{item.price}</p>
            </div>
            <div className="cart-item-quantity">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="cart-item-actions">
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
              <button onClick={() => addToFavorites(item)}>♥</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total-bar">
        <span className="total-text">Total: {getTotalItems()} products ${getTotalPrice()}</span>
        <button className="btn-place-order">PLACE AN ORDER</button>
      </div>
    </div>
  );
};

export default Cart;