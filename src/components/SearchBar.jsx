import React, { useState } from "react";
import './css/searchBar.css'; // Import your CSS file
import {useHistory} from 'react-router-dom';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const history = useHistory();

  // const handleChange = (event) => {
  //   setQuery(event.target.value);
  // };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalized = query.trim().toLowerCase();
    const routes = [
      { terms: ["ram", "ram mandir", "ayodhya"], route: "/rammandir" },
      { terms: ["lotus", "lotus temple", "bahai"], route: "/lotus" },
      { terms: ["akshardham", "delhi"], route: "/Akshardham" },
      { terms: ["pilgrimage", "temple", "destinations"], route: "/pilgrimage" },
    ];
    const match = routes.find((item) => item.terms.some((term) => normalized.includes(term)));
    history.push(match ? match.route : "/pilgrimage");
  };

  return (
    <form className="search-bar-container" onSubmit={handleSubmit}>
        <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            placeholder="Enter Keyword here..."
        />
        <button type="submit" className="search-button">
            SEARCH <i className="fas fa-search"></i>
        </button>
    </form>
  );
};

export default SearchBar;
