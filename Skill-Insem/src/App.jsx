import React from "react";
import SortableTable from "./SortableTable";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <h2>Employee Table</h2>
      <SortableTable />
    </div>
  );
}

export default App;
