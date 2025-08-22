// frontend/my-app/src/SearchRecipes.js
import React, { useState } from "react";

const SearchRecipes = () => {
  const [filters, setFilters] = useState({
    title: "",
    cuisine: "",
    rating: "",
    total_time: "",
    calories: "",
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await fetch(`http://localhost:5000/api/recipes/search?${query}`);
      const data = await res.json();
      setResults(data.data);
    } catch (err) {
      console.error("Search failed:", err);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Search Recipes</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          name="title"
          placeholder="Title"
          value={filters.title}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <input
          name="cuisine"
          placeholder="Cuisine"
          value={filters.cuisine}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <input
          name="rating"
          placeholder="Rating e.g. >=4.5"
          value={filters.rating}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <input
          name="total_time"
          placeholder="Total Time e.g. <=60"
          value={filters.total_time}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <input
          name="calories"
          placeholder="Calories e.g. <=400"
          value={filters.calories}
          onChange={handleChange}
          style={{ marginRight: "10px" }}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : results.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Cuisine</th>
              <th>Rating</th>
              <th>Total Time</th>
              <th>Serves</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{r.cuisine}</td>
                <td>{r.rating} ⭐</td>
                <td>{r.total_time} mins</td>
                <td>{r.serves}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SearchRecipes;
