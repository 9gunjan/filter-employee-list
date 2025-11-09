import { useState } from "react";
import "./App.css";

const employees = [
  { id: 1, name: "Gunjan", dept: "Engineering" },
  { id: 2, name: "Riya", dept: "Design" },
  { id: 3, name: "Raj", dept: "Engineering" },
  { id: 4, name: "Meera", dept: "Marketing" },
];

function App() {
  const options = ["All", "Engineering", "Design", "Marketing"];
  const [list, setList] = useState(employees);

  const handleChangeOption = (e) => {
    const selected = e.target.value;
    if (selected === "All") {
      setList(employees);
    } else {
      const filteredList = employees.filter((item) => item.dept === selected);
      setList(filteredList);
    }
  };
  return (
    <div>
      <select onChange={handleChangeOption}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {list.map((employee) => (
        <p key={employee.id}>{employee.name}</p>
      ))}
    </div>
  );
}

export default App;
