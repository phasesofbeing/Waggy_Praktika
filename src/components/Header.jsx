import React from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

const Header = () => {
  const { setSearchTerm } = useSearch();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <header className="header">
      <div className="info">
        <div className="container header__top">
          <Link to="/" className="header__logo">
            <img src="img/logo.svg" alt="logo" />
          </Link>
          <div className="header__search">
            <input
              type="search"
              className="input-search"
              placeholder="Search for more than 10,000 products"
              onChange={handleSearchChange}
            />
          </div>
          <div className="header__phone">
            <p>Phone</p>
            <p>+98034984089</p>
          </div>
          <div className="header__email">
            <p>Email</p>
            <p>waggy@gmail.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;