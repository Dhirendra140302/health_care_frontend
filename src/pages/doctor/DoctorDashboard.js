import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";

function DoctorDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchAppointments();
  }, []);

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

  const completeAppointment = async (appointmentId) => {
    if (!window.confirm("Mark this appointment as completed?")) return;
    
    try {
      await API.put(`/appointments/complete/${appointmentId}`);
      alert("Appointment marked as completed!");
      fetchAppointments();
    } catch (err) {
      console.error("Failed to complete appointment:", err);
      alert("Failed to complete appointment: " + (err.response?.data?.message || err.message));
    }
  };

  const cancelAppointment = async (appointmentId) => {
    if (!window.confirm("Cancel this appointment?")) return;
    
    try {
      await API.put(`/appointments/cancel/${appointmentId}`);
      alert("Appointment cancelled!");
      fetchAppointments();
    } catch (err) {
      console.error("Failed to cancel appointment:", err);
      alert("Failed to cancel appointment: " + (err.response?.data?.message || err.message));
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === "all") return true;
    return apt.status === filter.toUpperCase();
  });

  return (
    <div className="min-vh-100" style={{ 
      background: "linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Medical background pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M50 30 L50 20 L40 20 L40 30 L30 30 L30 40 L40 40 L40 50 L50 50 L50 40 L60 40 L60 30 Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '100px 100px',
        opacity: 0.3,
        zIndex: 0
      }}></div>

      <nav className="navbar navbar-dark bg-transparent" style={{ position: 'relative', zIndex: 1 }}>
        <div className="container-fluid px-4">
          <span className="navbar-brand mb-0 h1 fw-bold">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="me-2 heartbeat-icon" viewBox="0 0 16 16">
              <path d="M8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143c.06.055.119.112.176.171a3.12 3.12 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15z"/>
            </svg>
            City Hospital - Doctor Portal
          </span>
          <button onClick={handleLogout} className="btn btn-outline-light">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0v2z"/>
              <path fillRule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3z"/>
            </svg>
            Logout
          </button>
        </div>
      </nav>

      <div className="container py-4" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center text-white mb-4">
          <div className="mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" fill="white" className="pulse-animation" viewBox="0 0 16 16">
              <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7Zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5.784 6A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216ZM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
            </svg>
          </div>
          <h1 className="display-5 fw-bold">Doctor Dashboard</h1>
          <p className="lead">Manage your appointments and patient consultations</p>
        </div>

        <div className="card shadow-lg border-0 rounded-4 hospital-card">
          <div className="card-body p-4">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading appointments...</p>
              </div>
            ) : (
              <>
                <div className="btn-group mb-4 w-100" role="group">
                  <button
                    onClick={() => setFilter("all")}
                    className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3z"/>
                    </svg>
                    All ({appointments.length})
                  </button>
                  <button
                    onClick={() => setFilter("scheduled")}
                    className={`btn ${filter === "scheduled" ? "btn-warning" : "btn-outline-warning"}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                      <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                    </svg>
                    Scheduled ({appointments.filter(a => a.status === "SCHEDULED").length})
                  </button>
                  <button
                    onClick={() => setFilter("completed")}
                    className={`btn ${filter === "completed" ? "btn-success" : "btn-outline-success"}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg>
                    Completed ({appointments.filter(a => a.status === "COMPLETED").length})
                  </button>
                  <button
                    onClick={() => setFilter("cancelled")}
                    className={`btn ${filter === "cancelled" ? "btn-danger" : "btn-outline-danger"}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                    </svg>
                    Cancelled ({appointments.filter(a => a.status === "CANCELLED").length})
                  </button>
                </div>

                {filteredAppointments.length > 0 ? (
                  <div className="row g-3">
                    {filteredAppointments.map((apt) => (
                      <div key={apt.id} className="col-12">
                        <div className="card border-0 shadow-sm hover-lift">
                          <div className="card-body">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="flex-grow-1">
                                <h5 className="card-title fw-bold mb-2">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#1976d2" className="me-2" viewBox="0 0 16 16">
                                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
                                  </svg>
                                  Patient: {apt.patient?.user?.name || "Unknown"}
                                </h5>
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
                                {apt.initialSymptoms && (
                                  <p className="card-text text-muted mb-2">
                                    <strong>Symptoms:</strong> {apt.initialSymptoms}
                                  </p>
                                )}
                                {apt.meetingLink && apt.status === "SCHEDULED" && (
                                  <a href={apt.meetingLink} target="_blank" rel="noopener noreferrer" 
                                     className="btn btn-sm btn-outline-primary mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                                      <path d="M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2V5z"/>
                                    </svg>
                                    Join Video Consultation
                                  </a>
                                )}
                              </div>
                              <div className="d-flex flex-column align-items-end gap-2">
                                <span className={`badge ${
                                  apt.status === "SCHEDULED" ? "bg-warning" :
                                  apt.status === "COMPLETED" ? "bg-success" :
                                  apt.status === "CANCELLED" ? "bg-danger" : "bg-secondary"
                                } fs-6`}>
                                  {apt.status}
                                </span>
                                
                                {apt.status === "SCHEDULED" && (
                                  <div className="btn-group-vertical">
                                    <button
                                      onClick={() => completeAppointment(apt.id)}
                                      className="btn btn-sm btn-success"
                                    >
                                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="me-1" viewBox="0 0 16 16">
                                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                                      </svg>
                                      Complete
                                    </button>
                                    <button
                                      onClick={() => cancelAppointment(apt.id)}
                                      className="btn btn-sm btn-danger"
                                    >
                                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="me-1" viewBox="0 0 16 16">
                                        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
                                      </svg>
                                      Cancel
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5 text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" className="mb-3" viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                      <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                    </svg>
                    <p>No {filter !== "all" ? filter : ""} appointments found.</p>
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

export default DoctorDashboard;
