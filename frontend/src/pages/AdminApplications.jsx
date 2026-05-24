/*import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminApplications() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await api.get("/applications");
      setApplications(res.data);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to load applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/applications/${id}/status`, { status });
      alert(`Application ${status} successfully`);
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div>
      <h2>Admin Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found</p>
      ) : (
        applications.map((app) => (
          <div
            key={app._id}
            style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
          >
            <h3>{app.job?.title}</h3>
            <p><strong>Company:</strong> {app.job?.company}</p>
            <p><strong>Student Name:</strong> {app.student?.name}</p>
            <p><strong>Email:</strong> {app.student?.email}</p>
            <p><strong>Branch:</strong> {app.student?.branch}</p>
            <p><strong>CGPA:</strong> {app.student?.cgpa}</p>
            <p><strong>Status:</strong> {app.status}</p>

            <button onClick={() => updateStatus(app._id, "shortlisted")}>
              Shortlist
            </button>

            <button
              onClick={() => updateStatus(app._id, "rejected")}
              style={{ marginLeft: "10px" }}
            >
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminApplications;*/
import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminApplications() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await api.get("/applications");
      setApplications(res.data);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to load applications");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/applications/${id}/status`, { status });
      alert(`Application ${status} successfully`);
      fetchApplications();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    if (status === "shortlisted") return "green";
    if (status === "rejected") return "red";
    return "orange";
  };

  return (
    <div className="container">
      <h2 className="page-title">Admin Applications</h2>

      {applications.filter((app) => app.job).length === 0 ? (
        <p>No applications found</p>
      ) : (
        applications
          .filter((app) => app.job)
          .map((app) => (
            <div key={app._id} className="app-card">
              <h3>{app.job?.title}</h3>
              <p><strong>Company:</strong> {app.job?.company}</p>
              <p><strong>Student Name:</strong> {app.student?.name}</p>
              <p><strong>Email:</strong> {app.student?.email}</p>
              <p><strong>Branch:</strong> {app.student?.branch}</p>
              <p><strong>CGPA:</strong> {app.student?.cgpa}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span style={{ color: getStatusColor(app.status), fontWeight: "bold" }}>
                  {app.status}
                </span>
              </p>

              <div className="button-row">
                <button onClick={() => updateStatus(app._id, "shortlisted")}>
                  Shortlist
                </button>
                <button onClick={() => updateStatus(app._id, "rejected")}>
                  Reject
                </button>
              </div>
            </div>
          ))
      )}
    </div>
  );
}

export default AdminApplications;