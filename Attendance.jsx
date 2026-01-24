import { useEffect, useState } from "react";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  // load students
  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);
 


  // toggle checkbox
  const toggle = (id) => {
    setAttendance({ ...attendance, [id]: !attendance[id] });
  };

  // save attendance
  const saveAttendance = async () => {
    const today = new Date().toISOString().slice(0, 10);

    const records = students.map(s => ({
      studentId: s._id,
      date: today,
      present: attendance[s._id] || false
    }));

    await fetch("http://localhost:5000/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(records)
    });

    alert("Attendance Saved");
  };
  const deleteStudent = async (id) => {
  if (!window.confirm("Delete this student and all attendance?")) return;

  await fetch(`http://localhost:5000/api/students/${id}`, {
    method: "DELETE"
  });

  setStudents(students.filter(s => s._id !== id));
};


  return (
    <div>
      <h2>Attendance</h2>

      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Present</th>
          </tr>
        </thead>

       <tbody>
  {students.map((s, i) => (
    <tr key={s._id}>
      <td>{i + 1}</td>
      <td>{s.name}</td>
      <td>
        <input
          type="checkbox"
          className="form-check-input"
          onChange={() => toggle(s._id)}
        />
      </td>
      <td>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => deleteStudent(s._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

      </table>

      <button className="btn btn-primary" onClick={saveAttendance}>
        Save Attendance
      </button>
    </div>
  );
}

export default Attendance;