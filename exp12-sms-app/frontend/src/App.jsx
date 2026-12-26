
import { useEffect, useState } from "react";
import {
  getStudents,
  addStudent,
  deleteStudent
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    rollNo: "",
    name: "",
    age: "",
    branch: "ECE"
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadStudents() {
    try {
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await addStudent({
        ...form,
        age: Number(form.age)
      });

      setMessage("Student added successfully!");
      setForm({
        rollNo: "",
        name: "",
        age: "",
        branch: "ECE"
      });

      await loadStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      setError("");
      setMessage("");
      await deleteStudent(id);
      setMessage("Student deleted successfully!");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Manage student records easily</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>Add New Student</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="rollNo"
              placeholder="Roll Number"
              value={form.rollNo}
              onChange={handleChange}
              required
            />

            <input
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="age"
              type="number"
              placeholder="Age"
              min="1"
              value={form.age}
              onChange={handleChange}
              required
            />

            <select
              name="branch"
              value={form.branch}
              onChange={handleChange}
              required
            >
              <option value="ECE">ECE</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ME">ME</option>
              <option value="EE">EE</option>
              <option value="CE">CE</option>
            </select>

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Student"}
            </button>
          </form>

          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}
        </section>

        <section className="table-card">
          <div className="table-heading">
            <h2>Student Records</h2>
            <button className="refresh" onClick={loadStudents}>
              Refresh
            </button>
          </div>

          <p className="count">Total Students: {students.length}</p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Roll No.</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Branch</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="5">No students found.</td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student._id}>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.branch}</td>
                      <td>
                        <button
                          className="delete"
                          onClick={() => handleDelete(student._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer>
        <p>Student Management System | MERN Stack Project</p>
      </footer>
    </div>
  );
}

export default App;
