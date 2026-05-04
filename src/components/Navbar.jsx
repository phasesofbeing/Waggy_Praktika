import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FavoritesContext } from "../context/FavoritesContext";

const Navbar = () => {
  const { cartCount } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="menu">
      <div className="container header__menu">
        <nav>
          <ul className="menu-link">
            <li><NavLink to="/" end className="menu-a">Home</NavLink></li>
            <li><NavLink to="/page" className="menu-a">Page</NavLink></li>
            <li><NavLink to="/shop" className="menu-a">Shop</NavLink></li>
            <li><NavLink to="/blog" className="menu-a">Blog</NavLink></li>
            <li><NavLink to="/contact" className="menu-a">Contact</NavLink></li>
            <li><NavLink to="/offers" className="menu-a">Offers</NavLink></li>
          </ul>
        </nav>
        <div className="menu-icon">
          <img src="img/account.svg" alt="account" />
          <NavLink to="/favorites">
            <img src="img/heart.svg" alt="heart" />
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </NavLink>
          <NavLink to="/cart">
            <img src="img/cart.svg" alt="cart" />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;