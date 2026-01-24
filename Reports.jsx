import { useEffect, useState } from "react";

function Reports() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/attendance")
      .then(res => res.json())
      .then(data => setRecords(data));
  }, []);

  return (
    <div>
      <h2>Reports</h2>

      <table className="table table-striped mt-3">
        <thead className="table-dark">
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.studentId?.name}</td>
              <td>
                <span className={`badge ${r.present ? "bg-success" : "bg-danger"}`}>
                  {r.present ? "Present" : "Absent"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;