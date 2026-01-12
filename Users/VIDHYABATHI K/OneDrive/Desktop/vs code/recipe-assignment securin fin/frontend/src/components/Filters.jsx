import React, { useState } from "react";

function Filters({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
      <input
        type="text"
        placeholder="Search recipe by name..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSearch(e.target.value); // live filtering
        }}
        style={{ padding: "8px", width: "250px" }}
      />
    </div>
  );
}

export default Filters;
