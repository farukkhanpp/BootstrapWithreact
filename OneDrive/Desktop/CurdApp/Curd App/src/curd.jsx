
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Curd = () => {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    phone: ""
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setStudents(students.map((student) =>
        student.id === editId
          ? { ...form, id: editId }
          : student
      ));
      setEditId(null);
    } else {
      setStudents([
        ...students,
        { ...form, id: Date.now() }
      ]);
    }

    setForm({ name: "", email: "", course: "", phone: "" });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      phone: student.phone
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Student Management
        </span>
      </nav>

      <div className="container py-5">
        <div className="row g-4">

          {/* Student Form */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0">
                  {editId ? "Update Student" : "Add New Student"}
                </h5>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter student name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Course</label>
                    <select
                      name="course"
                      className="form-select"
                      value={form.course}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Course</option>
                      <option value="BCA">BCA</option>
                      <option value="MCA">MCA</option>
                      <option value="B.Tech">B.Tech</option>
                      <option value="MBA">MBA</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="Enter phone number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button className="btn btn-primary w-100">
                    <i className="bi bi-check-circle me-2"></i>
                    {editId ? "Update Student" : "Add Student"}
                  </button>

                  {editId && (
                    <button
                      type="button"
                      className="btn btn-secondary w-100 mt-2"
                      onClick={() => {
                        setEditId(null);
                        setForm({
                          name: "",
                          email: "",
                          course: "",
                          phone: ""
                        });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Student Table */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body">

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h5 className="mb-1">Student Records</h5>
                    <small className="text-muted">
                      Total Students: {students.length}
                    </small>
                  </div>
                </div>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Phone</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredStudents.map((student) => (
                        <tr key={student.id}>
                          <td className="fw-semibold">
                            {student.name}
                          </td>
                          <td>{student.email}</td>
                          <td>
                            <span className="badge bg-info text-dark">
                              {student.course}
                            </span>
                          </td>
                          <td>{student.phone}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => handleEdit(student)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>

                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(student.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}

                      {filteredStudents.length === 0 && (
                        <tr>
                          <td colSpan="5" className="text-center py-4 text-muted">
                            No students found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
