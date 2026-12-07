import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = () => {
    axios
      .get("http://localhost:8080/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = (rollNo) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios
        .delete(`http://localhost:8080/students/${rollNo}`)
        .then(() => fetchStudents())
        .catch((err) => console.error(err));
    }
  };

  const handleEdit = (student) => {
    setEditingStudent({ ...student });
  };

  const handleEditChange = (e) => {
    setEditingStudent({ ...editingStudent, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    axios
      .put(
        `http://localhost:8080/students/${editingStudent.rollNo}`,
        editingStudent
      )
      .then(() => {
        setEditingStudent(null);
        fetchStudents();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>All Students</h2>
      <table border="1" cellPadding={10}>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) =>
            editingStudent?.rollNo === s.rollNo ? (
              <tr key={s.rollNo}>
                <td>{s.rollNo}</td>
                <td>
                  <input
                    name="name"
                    value={editingStudent.name}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <input
                    name="gender"
                    value={editingStudent.gender}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <input
                    name="department"
                    value={editingStudent.department}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <button onClick={handleEditSubmit}>Save</button>
                  <button onClick={() => setEditingStudent(null)}>
                    Cancel
                  </button>
                </td>
              </tr>
            ) : (
              <tr key={s.rollNo}>
                <td>{s.rollNo}</td>
                <td>{s.name}</td>
                <td>{s.gender}</td>
                <td>{s.department}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button onClick={() => handleDelete(s.rollNo)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
