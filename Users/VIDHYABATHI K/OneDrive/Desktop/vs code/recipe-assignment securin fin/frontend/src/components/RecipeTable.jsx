import React from "react";

function RecipeTable({ recipes, onSelect }) {
  return (
    <table
      border="1"
      cellPadding="10"
      width="100%"
      style={{ borderCollapse: "collapse", backgroundColor: "#fff" }}
    >
      <thead style={{ backgroundColor: "#f1f5f9" }}>
        <tr>
          <th>#</th>
          <th>Recipe Name</th>
          <th>Cuisine</th>
        </tr>
      </thead>

      <tbody>
        {recipes.length === 0 ? (
          <tr>
            <td colSpan="3" align="center">
              No recipes found
            </td>
          </tr>
        ) : (
          recipes.map((recipe, index) => (
            <tr
              key={recipe.id}
              onClick={() => onSelect(recipe)}
              style={{ cursor: "pointer" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#fff")
              }
            >
              <td>{index + 1}</td>
              <td>{recipe.title || "N/A"}</td>
              <td>{recipe.cuisine || "N/A"}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default RecipeTable;
