import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Dashboard statistics
  const totalApplications = jobs.length;

  const applied = jobs.filter(
    (job) => job.status === "Applied"
  ).length;

  const interviews = jobs.filter(
    (job) => job.status === "Interview"
  ).length;

  const offers = jobs.filter(
    (job) => job.status === "Offer"
  ).length;

  const rejected = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  // Search + filter
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  function getStatusClass(status) {
    return status.toLowerCase();
  }

  function addJob(e) {
    e.preventDefault();

    if (!company || !role) return;

    const newJob = {
      id: Date.now(),
      company,
      role,
      status,
      date: date || new Date().toISOString().split("T")[0],
      notes,
    };

    setJobs([...jobs, newJob]);

    setCompany("");
    setRole("");
    setStatus("Applied");
    setDate("");
    setNotes("");
  }

  function updateStatus(id, newStatus) {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status: newStatus } : job
      )
    );
  }

  function deleteJob(id) {
    setJobs(jobs.filter((job) => job.id !== id));
  }

  function formatDate(dateString) {
    if (!dateString) return "No date";

    return new Date(dateString + "T00:00:00").toLocaleDateString(
      "en-ZA",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  }

  return (
    <div className="app">

      <header>
        <h1>Job Tracker</h1>
        <p>Keep track of your job applications.</p>
      </header>

      {/* Dashboard */}
      <div className="dashboard">

        <div className="stat-card">
          <h3>Total</h3>
          <strong>{totalApplications}</strong>
        </div>

        <div className="stat-card">
          <h3>Applied</h3>
          <strong>{applied}</strong>
        </div>

        <div className="stat-card">
          <h3>Interviews</h3>
          <strong>{interviews}</strong>
        </div>

        <div className="stat-card">
          <h3>Offers</h3>
          <strong>{offers}</strong>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <strong>{rejected}</strong>
        </div>

      </div>

      {/* Add Job Form */}
      <form onSubmit={addJob} className="job-form">

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job title"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button type="submit">
          Add Application
        </button>

      </form>

      {/* Applications */}
      <section className="jobs">

        <div className="jobs-header">

          <h2>
            Applications ({filteredJobs.length})
          </h2>

          <div className="filters">

            <input
              type="text"
              placeholder="Search applications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>

          </div>

        </div>

        {filteredJobs.length === 0 ? (
          <p className="empty">
            No applications found.
          </p>
        ) : (
          filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>

              <div>
                <h3>{job.role}</h3>
                <p>{job.company}</p>

                <small>
                  Applied: {formatDate(job.date)}
                </small>

                {job.notes && (
                  <p className="job-notes">
                    {job.notes}
                  </p>
                )}
              </div>

              <div className="status-container">

                <span
                  className={`status-badge ${getStatusClass(
                    job.status
                  )}`}
                >
                  {job.status}
                </span>

                <select
                  value={job.status}
                  onChange={(e) =>
                    updateStatus(job.id, e.target.value)
                  }
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>

              </div>

              <button
                className="delete"
                onClick={() => deleteJob(job.id)}
              >
                Delete
              </button>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default App;