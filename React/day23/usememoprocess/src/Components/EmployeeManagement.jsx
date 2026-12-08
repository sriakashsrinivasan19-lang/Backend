
import React, { useState, useMemo } from "react";

const EmployeeManagement = () => {

  const [employees] = useState([
    { id: 1, name: "Sri", department: "IT", salary: 30000 },
    { id: 2, name: "Akash", department: "HR", salary: 25000 },
    { id: 3, name: "Praveen", department: "IT", salary: 40000 },
    { id: 4, name: "Bhuvi", department: "Sales", salary: 28000 },
    { id: 5, name: "Suva", department: "HR", salary: 35000 },
   
  ]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("none");
  const [dark, setDark] = useState(false);

  // useMemo for search, filter and sorting
  const filteredEmployees = useMemo(() => {

    let result = [...employees];

    // Search by name
    if (search !== "") {
      result = result.filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by department
    if (department !== "All") {
      result = result.filter((employee) =>
        employee.department === department
      );
    }

    // Sort by salary
    if (sort === "low") {
      result.sort((a, b) => a.salary - b.salary);
    }

    if (sort === "high") {
      result.sort((a, b) => b.salary - a.salary);
    }

    return result;

  }, [employees, search, department, sort]);

  // Calculate total salary
  const totalSalary = useMemo(() => {
    return filteredEmployees.reduce(
      (total, employee) => total + employee.salary, 0
    );
  }, [filteredEmployees]);

  return (
    <div className={`${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen p-6`}>

      <h1 className="text-2xl font-bold mb-5">
        Employee Management
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-5"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="flex flex-wrap gap-3 mb-5">

        <input
          type="text"
          placeholder="Search employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded text-black"
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="p-2 border rounded text-black"
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Sales">Sales</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="p-2 border rounded text-black"
        >
          <option value="none">Default Salary</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

      </div>

      <h2 className="font-semibold mb-3">
        Total Employees: {filteredEmployees.length}
      </h2>

      <h2 className="font-semibold mb-3">
        Total Salary: ₹{totalSalary.toLocaleString("en-IN")}
      </h2>

      <div className="grid gap-3">

        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white text-black p-4 rounded shadow"
          >
            <h3 className="font-bold">{employee.name}</h3>
            <p>Department: {employee.department}</p>
            <p>Salary: ₹{employee.salary.toLocaleString("en-IN")}</p>
          </div>
        ))}

        {filteredEmployees.length === 0 && (
          <p>No employees found.</p>
        )}

      </div>

    </div>
  );
};

export default EmployeeManagement;
