import React from "react";

function RecipeDrawer({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "350px",
        height: "100%",
        backgroundColor: "#ffffff",
        padding: "20px",
        boxShadow: "-4px 0 10px rgba(0,0,0,0.15)",
        overflowY: "auto",
      }}
    >
      <button
        onClick={onClose}
        style={{
          marginBottom: "15px",
          padding: "6px 12px",
          cursor: "pointer",
        }}
      >
        Close
      </button>

      <h2>{recipe.title}</h2>

      <p><b>Cuisine:</b> {recipe.cuisine}</p>
      <p><b>Rating:</b> {recipe.rating ?? "N/A"}</p>
      <p><b>Prep Time:</b> {recipe.prep_time ?? "N/A"} mins</p>
      <p><b>Cook Time:</b> {recipe.cook_time ?? "N/A"} mins</p>
      <p><b>Total Time:</b> {recipe.total_time ?? "N/A"} mins</p>
      <p><b>Serves:</b> {recipe.serves ?? "N/A"}</p>

      <hr />

      <p><b>Description:</b></p>
      <p>{recipe.description || "No description available"}</p>
    </div>
  );
}

export default RecipeDrawer;
