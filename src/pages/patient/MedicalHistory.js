import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

function MedicalHistory() {
  const [consultations, setConsultations] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("appointments");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [consultationsRes, appointmentsRes] = await Promise.all([
          API.get("/consultations/history"),
          API.get("/appointments")
        ]);
        
        setConsultations(consultationsRes.data.data || []);
        setAppointments(appointmentsRes.data.data || []);
      } catch (err) {
        console.error("Failed to fetch medical data:", err);
        alert("Failed to load medical data: " + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
          <Link to="/patient" className="btn btn-outline-light">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
            </svg>
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="container py-4" style={{ position: 'relative', zIndex: 1 }}>
        <div className="card shadow-lg border-0 rounded-4 hospital-card">
          <div className="card-body p-4">
            <div className="text-center mb-4">
              <div className="bg-success bg-gradient rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: "70px", height: "70px" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="white" viewBox="0 0 16 16">
                  <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
                  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8zm0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z"/>
                </svg>
              </div>
              <h2 className="fw-bold mb-2" style={{ color: '#0d47a1' }}>Medical Records</h2>
              <p className="text-muted">Your complete health history and consultation records</p>
            </div>

            <ul className="nav nav-pills mb-4 justify-content-center">
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "appointments" ? "active" : ""}`}
                  onClick={() => setActiveTab("appointments")}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/>
                    <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                  </svg>
                  Appointments ({appointments.length})
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link ${activeTab === "consultations" ? "active" : ""}`}
                  onClick={() => setActiveTab("consultations")}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                  </svg>
                  Consultation History ({consultations.length})
                </button>
              </li>
            </ul>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading medical records...</p>
              </div>
            ) : (
              <>
                {activeTab === "appointments" && (
                  <div>
                    {appointments.length > 0 ? (
                      <div className="row g-3">
                        {appointments.map((apt) => (
                          <div key={apt.id} className="col-12">
                            <div className={`card border-0 shadow-sm hover-lift ${apt.status === "COMPLETED" ? "bg-light" : ""}`}>
                              <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start">
                                  <div className="flex-grow-1">
                                    <h5 className="card-title fw-bold mb-2">
                                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#2e7d32" className="me-2" viewBox="0 0 16 16">
                                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                                      </svg>
                                      Dr. {apt.doctor?.user?.name || "Unknown"}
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
                                        Join Video Call
                                      </a>
                                    )}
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
                        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" className="mb-3" viewBox="0 0 16 16">
                          <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/>
                          <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                        </svg>
                        <p>No appointments found.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "consultations" && (
                  <div>
                    {consultations.length > 0 ? (
                      <div className="row g-3">
                        {consultations.map((r) => (
                          <div key={r.id} className="col-12">
                            <div className="card border-0 shadow-sm bg-light hover-lift">
                              <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#2e7d32" className="me-2" viewBox="0 0 16 16">
                                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                                  </svg>
                                  <p className="fw-bold mb-0">
                                    {r.consultationDate ? new Date(r.consultationDate).toLocaleString() : "N/A"}
                                  </p>
                                </div>
                                <div className="mb-2">
                                  <strong>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"/>
                                    </svg>
                                    Assessment:
                                  </strong> {r.assessment || "N/A"}
                                </div>
                                <div className="mb-2">
                                  <strong>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                                      <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
                                      <path d="M5 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm5 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm5 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                                    </svg>
                                    Plan:
                                  </strong> {r.plan || "N/A"}
                                </div>
                                {r.subjectiveNotes && (
                                  <div className="text-muted mb-2">
                                    <strong>Notes:</strong> {r.subjectiveNotes}
                                  </div>
                                )}
                                {r.objectiveFindings && (
                                  <div className="text-muted">
                                    <strong>Findings:</strong> {r.objectiveFindings}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5 text-muted">
                        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" className="mb-3" viewBox="0 0 16 16">
                          <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
                          <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8zm0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z"/>
                        </svg>
                        <p>No consultation records found.</p>
                        <small>Consultation records are created by doctors after completing appointments.</small>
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

export default MedicalHistory;
