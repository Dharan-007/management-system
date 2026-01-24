import { useState } from "react";

function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    className: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name) {
      alert("Student name is required");
      return;
    }

    await fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Student added successfully");

    setForm({ name: "", rollNo: "", className: "" });
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form className="card p-4 mt-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Student Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Roll Number</label>
          <input
            type="text"
            className="form-control"
            name="rollNo"
            value={form.rollNo}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Class</label>
          <input
            type="text"
            className="form-control"
            name="className"
            value={form.className}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success">
          Add Student
        </button>
      </form>
    </div>
  );
}

export default AddStudent;