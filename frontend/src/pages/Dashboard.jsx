/*import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalJobs: 0,
    totalApplications: 0,
    shortlisted: 0,
    rejected: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/stats");
        setStats(res.data);
      } catch (error) {
        console.log(error);
        alert(error.response?.data?.message || "Failed to load dashboard");
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <p><strong>Total Students:</strong> {stats.totalStudents}</p>
      <p><strong>Total Jobs:</strong> {stats.totalJobs}</p>
      <p><strong>Total Applications:</strong> {stats.totalApplications}</p>
      <p><strong>Shortlisted:</strong> {stats.shortlisted}</p>
      <p><strong>Rejected:</strong> {stats.rejected}</p>
    </div>
  );
}

export default Dashboard;*/
import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalJobs: 0,
    totalApplications: 0,
    shortlisted: 0,
    rejected: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/stats");
        setStats(res.data);
      } catch (error) {
        console.log(error);
        alert(error.response?.data?.message || "Failed to load dashboard");
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="container">
      <h2 className="page-title">Admin Dashboard</h2>

      <div className="stat-grid">
        <div className="stat-box">
          <h3>{stats.totalStudents}</h3>
          <p>Total Students</p>
        </div>

        <div className="stat-box">
          <h3>{stats.totalJobs}</h3>
          <p>Total Jobs</p>
        </div>

        <div className="stat-box">
          <h3>{stats.totalApplications}</h3>
          <p>Total Applications</p>
        </div>

        <div className="stat-box">
          <h3>{stats.shortlisted}</h3>
          <p>Shortlisted</p>
        </div>

        <div className="stat-box">
          <h3>{stats.rejected}</h3>
          <p>Rejected</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;