import React, { useState } from "react";

function SortableTable() {
  const [data, setData] = useState([
    { name: "Ravi", department: "CSE", salary: 55000 },
    { name: "Surya", department: "ECE", salary: 40000 },
    {name: "Anitha",department: "Mechanical",salary:3000},
    {name: "Lakshmi",department: "EEE",salary:5000},

  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <table>
      <thead>
        <tr>
          <th onClick={() => handleSort("name")}>Name</th>
          <th onClick={() => handleSort("department")}>Department</th>
          <th onClick={() => handleSort("salary")}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((emp, index) => (
          <tr key={index}>
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default SortableTable;
