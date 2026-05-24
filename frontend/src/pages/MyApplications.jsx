/*import { useEffect, useState } from "react";
import api from "../api/axios";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications/my");
        setApplications(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="container">
      <h2 className="page-title">My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications</p>
      ) : (
        applications.map((app) => (
          <div key={app._id} className="app-card">
            <h3>{app.job?.title}</h3>
            <p><strong>Company:</strong> {app.job?.company}</p>
            <p><strong>Status:</strong> {app.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;*/
import { useEffect, useState } from "react";
import api from "../api/axios";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications/my");
        setApplications(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    if (status === "shortlisted") return "green";
    if (status === "rejected") return "red";
    return "orange";
  };

  return (
    <div className="container">
      <h2 className="page-title">My Applications</h2>

      {applications.filter((app) => app.job).length === 0 ? (
        <p>No applications</p>
      ) : (
        applications
          .filter((app) => app.job)
          .map((app) => (
            <div key={app._id} className="app-card">
              <h3>{app.job?.title}</h3>
              <p><strong>Company:</strong> {app.job?.company}</p>
              
              <p>
                <strong>Status:</strong>{" "}
                <span style={{ color: getStatusColor(app.status), fontWeight: "bold" }}>
                  {app.status}
                </span>
              </p>
            </div>
          ))
      )}
    </div>
  );
}

export default MyApplications;