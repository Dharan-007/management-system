import { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentCount: 0,
    absentCount: 0
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard")
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  return (
    <div>
      <h2>Teacher Dashboard</h2>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5>Total Students</h5>
              <h3>{stats.totalStudents}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5>Present</h5>
              <h3>{stats.presentCount}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-danger text-white">
            <div className="card-body">
              <h5>Absent</h5>
              <h3>{stats.absentCount}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;