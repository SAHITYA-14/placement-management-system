/*import { useEffect, useState } from "react";
import api from "../api/axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs");
        setJobs(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);

  const applyJob = async (jobId) => {
  try {
    await api.post("/applications/apply", { jobId });
    alert("Applied successfully");
  } catch (error) {
    alert(error.response?.data?.message || "Apply failed");
  }
};

  return (
    <div>
      <h2>Available Jobs</h2>

      {jobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
            <h3>{job.title}</h3>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <p><strong>Description:</strong> {job.description}</p>
            <button onClick={() => applyJob(job._id)}>Apply</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;*/
import { useEffect, useState } from "react";
import api from "../api/axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs");
        setJobs(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, []);

  const applyJob = async (jobId) => {
    try {
      await api.post("/applications/apply", { jobId });
      alert("Applied successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Apply failed");
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Available Jobs</h2>

      {jobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} className="job-card">
            <h3>{job.title}</h3>
            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <p><strong>Description:</strong> {job.description}</p>

            <div className="button-row">
              <button onClick={() => applyJob(job._id)}>Apply</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;