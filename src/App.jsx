import React, { useState } from "react";

function CrudApp() {
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addStudent = () => {
    if (name.trim() === "") return;
    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = name;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, name]);
    }
    setName("");
  };

  const editStudent = (index) => {
    setName(students[index]);
    setEditIndex(index);
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Simple CRUD App</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addStudent}>{editIndex !== null ? "Update" : "Add"}</button>

      <ul>
        {students.map((s, i) => (
          <li key={i}>
            {s}{" "}
            <button onClick={() => editStudent(i)}>Edit</button>
            <button onClick={() => deleteStudent(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CrudApp;
