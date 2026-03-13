
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === "users") fetchUsers();
    if (activeTab === "doctors") fetchDoctors();
    if (activeTab === "appointments") fetchAppointments();
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/users/all");
      setUsers(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      alert("Failed to load users: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await API.get("/doctors");
      setDoctors(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
      alert("Failed to load doctors: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/appointments");
      setAppointments(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
      alert("Failed to load appointments: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-vh-100" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <nav className="navbar navbar-dark bg-transparent">
        <div className="container-fluid px-4">
          <span className="navbar-brand mb-0 h1 fw-bold">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="me-2" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M9.05.435c-.58-.58-1.52-.58-2.1 0L.436 6.95c-.58.58-.58 1.519 0 2.098l6.516 6.516c.58.58 1.519.58 2.098 0l6.516-6.516c.58-.58.58-1.519 0-2.098L9.05.435zM8 4c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995A.905.905 0 0 1 8 4zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
            </svg>
            Healthcare Admin
          </span>
          <button onClick={handleLogout} className="btn btn-outline-light">
            Logout
          </button>
        </div>
      </nav>

      <div className="container py-4">
        <div className="text-center text-white mb-4">
          <h1 className="display-5 fw-bold">Admin Dashboard</h1>
          <p className="lead">Manage Doctors, Patients and Appointments</p>
        </div>

        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-4">
            {/* Tab Navigation */}
            <ul className="nav nav-pills mb-4">
              <li className="nav-item">
                <button
                  onClick={() => setActiveTab("users")}
                  className={`nav-link ${activeTab === "users" ? "active" : ""}`}
                >
                  All Users ({users.length})
                </button>
              </li>
              <li className="nav-item">
                <button
                  onClick={() => setActiveTab("doctors")}
                  className={`nav-link ${activeTab === "doctors" ? "active" : ""}`}
                >
                  Doctors ({doctors.length})
                </button>
              </li>
              <li className="nav-item">
                <button
                  onClick={() => setActiveTab("appointments")}
                  className={`nav-link ${activeTab === "appointments" ? "active" : ""}`}
                >
                  Appointments ({appointments.length})
                </button>
              </li>
            </ul>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <>
                {/* Users Tab */}
                {activeTab === "users" && (
                  <div>
                    <h4 className="fw-bold mb-3">All Users</h4>
                    {users.length > 0 ? (
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead className="table-light">
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Email</th>
                              <th>Roles</th>
                            </tr>
                          </thead>
                          <tbody>
                            {users.map((user) => (
                              <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                  {user.roles?.map(r => (
                                    <span key={r.name} className="badge bg-info me-1">{r.name}</span>
                                  )) || "N/A"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-5 text-muted">
                        <p>No users found.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Doctors Tab */}
                {activeTab === "doctors" && (
                  <div>
                    <h4 className="fw-bold mb-3">All Doctors</h4>
                    {doctors.length > 0 ? (
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead className="table-light">
                            <tr>
                              <th>ID</th>
                              <th>Name</th>
                              <th>Specialization</th>
                              <th>License</th>
                              <th>Email</th>
                            </tr>
                          </thead>
                          <tbody>
                            {doctors.map((doctor) => (
                              <tr key={doctor.id}>
                                <td>{doctor.id}</td>
                                <td>
                                  {doctor.firstName && doctor.lastName 
                                    ? `${doctor.firstName} ${doctor.lastName}`
                                    : doctor.user?.name || "N/A"}
                                </td>
                                <td>
                                  <span className="badge bg-primary">{doctor.specialization}</span>
                                </td>
                                <td><code>{doctor.licenseNumber}</code></td>
                                <td>{doctor.user?.email || "N/A"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-5 text-muted">
                        <p>No doctors found.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Appointments Tab */}
                {activeTab === "appointments" && (
                  <div>
                    <h4 className="fw-bold mb-3">All Appointments</h4>
                    {appointments.length > 0 ? (
                      <div className="row g-3">
                        {appointments.map((apt) => (
                          <div key={apt.id} className="col-12">
                            <div className="card border-0 shadow-sm">
                              <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start">
                                  <div className="flex-grow-1">
                                    <h5 className="card-title fw-bold mb-2">
                                      Appointment #{apt.id}
                                    </h5>
                                    <p className="card-text mb-2">
                                      <strong>Patient:</strong> {apt.patient?.user?.name || "N/A"}
                                    </p>
                                    <p className="card-text mb-2">
                                      <strong>Doctor:</strong> {apt.doctor?.user?.name || "N/A"}
                                    </p>
                                    <p className="card-text text-muted mb-2">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                                        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                                      </svg>
                                      {new Date(apt.startTime).toLocaleString()}
                                    </p>
                                    <p className="card-text mb-2">
                                      <strong>Purpose:</strong> {apt.purposeOfConsultation || "N/A"}
                                    </p>
                                  </div>
                                  <span className={`badge ${
                                    apt.status === "SCHEDULED" ? "bg-warning" :
                                    apt.status === "COMPLETED" ? "bg-success" :
                                    apt.status === "CANCELLED" ? "bg-danger" : "bg-secondary"
                                  } fs-6`}>
                                    {apt.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5 text-muted">
                        <p>No appointments found.</p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
