import React, { useState } from "react";
import StudentList from "./StudentList.js";
import RegisterStudent from "./RegisterStudent.js";

function App() {
  const [view, setView] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Management</h1>
      <button onClick={() => setView("list")}>Get Students</button>
      <button onClick={() => setView("register")}>Register Student</button>

      {view === "list" && <StudentList />}
      {view === "register" && (
        <RegisterStudent onRegistered={() => setView("list")} />
      )}
    </div>
  );
}

export default App;
