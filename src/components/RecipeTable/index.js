import React, { useState, useEffect } from "react";

const RecipeTable = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // ✅ error state

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null); // reset error on each fetch
      try {
        const res = await fetch(
          `http://localhost:5000/api/recipes?page=${page}&limit=${limit}`
        );
        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }
        const data = await res.json();
        setRecipes(data.data);
        setTotal(data.total);
      } catch (err) {
        console.error("Failed to fetch recipes:", err);
        setError("Failed to fetch recipes. Please try again later."); // set error message
      }
      setLoading(false);
    };

    fetchRecipes();
  }, [page, limit]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipe List</h1>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p> // ✅ show error message
      ) : recipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <>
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
              {recipes.map((r) => (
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

          <div style={{ marginTop: "20px" }}>
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Prev
            </button>
            <span style={{ margin: "0 10px" }}>
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>

            <select
              value={limit}
              onChange={(e) => setLimit(parseInt(e.target.value))}
              style={{ marginLeft: "20px" }}
            >
              <option value={10}>10 per page</option>
              <option value={15}>15 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </select>
          </div>
        </>
      )}
    </div>
  );
};

export default RecipeTable;
