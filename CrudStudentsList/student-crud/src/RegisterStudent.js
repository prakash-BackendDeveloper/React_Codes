import React, { useState } from "react";
import axios from "axios";

const RegisterStudent = ({ onRegistered }) => {
  const [student, setStudent] = useState({
    rollNo: "",
    name: "",
    gender: "",
    department: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/students", student)
      .then(() => {
        alert("Student registered!");
        onRegistered();
      })
      .catch((err) => console.error(err));
  };
  return (
    <div>
      <h2>Register Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="rollNo"
          placeholder="Roll No"
          value={student.rollNo}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={student.name}
          onChange={handleChange}
          required
        />
        <input
          name="gender"
          placeholder="Gender"
          value={student.gender}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterStudent;
