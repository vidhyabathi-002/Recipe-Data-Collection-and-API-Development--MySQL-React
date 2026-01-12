import React, { useEffect, useState } from "react";
import { fetchRecipes } from "./api/recipes";
import RecipeTable from "./components/RecipeTable";
import RecipeDrawer from "./components/RecipeDrawer";
import Filters from "./components/Filters";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipes()
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setRecipes(data);
        setFilteredRecipes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  const handleSearch = (query) => {
    const filtered = recipes.filter((r) =>
      r.title?.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRecipes(filtered);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1100px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>🍽 Recipe Management System</h1>

      <Filters onSearch={handleSearch} />

      {loading ? (
        <p>Loading recipes...</p>
      ) : (
        <RecipeTable
          recipes={filteredRecipes}
          onSelect={setSelectedRecipe}
        />
      )}

      <RecipeDrawer
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

export default App;
