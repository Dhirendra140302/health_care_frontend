import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function BookAppointment() {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("10:00");
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [purpose, setPurpose] = useState("General Checkup");
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get("/doctors")
      .then((res) => {
        if (res.data && res.data.data) {
          setDoctors(res.data.data);
          if (res.data.data.length > 0) {
            setSelectedDoctor(res.data.data[0].id);
          }
        }
      })
      .catch((err) => {
        console.error("Failed to fetch doctors:", err);
      });
  }, []);

  const book = async () => {
    if (!selectedDoctor) {
      alert("Please select a doctor");
      return;
    }

    try {
      setLoading(true);
      
      const [hours, minutes] = time.split(":");
      const appointmentDateTime = new Date(date);
      appointmentDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      const formattedDateTime = appointmentDateTime.toISOString();
      
      const res = await API.post("/appointments", { 
        doctorId: parseInt(selectedDoctor),
        startTime: formattedDateTime,
        purposeOfConsultation: purpose,
        initialSymptoms: symptoms
      });
      
      if (res.status === 201 || res.status === 200) {
        alert("Appointment booked successfully!");
        setPurpose("General Checkup");
        setSymptoms("");
      } else {
        alert("Failed to book appointment: " + (res.data?.message || "Something went wrong"));
      }
    } catch (err) {
      console.error("Booking error:", err);
      const errorMsg = err.response?.data?.message || err.message;
      alert("Error booking appointment: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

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
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-4 hospital-card">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div className="bg-primary bg-gradient rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: "70px", height: "70px" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" fill="white" viewBox="0 0 16 16">
                      <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/>
                      <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                    </svg>
                  </div>
                  <h2 className="fw-bold mb-2" style={{ color: '#0d47a1' }}>Book Appointment</h2>
                  <p className="text-muted">Schedule your consultation with our specialist doctors</p>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z"/>
                    </svg>
                    Select Doctor
                  </label>
                  <select
                    className="form-select form-select-lg"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                  >
                    {doctors.length === 0 ? (
                      <option>Loading doctors...</option>
                    ) : (
                      doctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          Dr. {doc.user?.name || "Unknown"} - {doc.specialization}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                    </svg>
                    Select Date
                  </label>
                  <div className="d-flex justify-content-center p-3 bg-light rounded-3">
                    <Calendar 
                      onChange={setDate} 
                      value={date}
                      minDate={new Date()}
                      className="rounded-3 border-0 shadow-sm"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                      <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                    </svg>
                    Select Time
                  </label>
                  <input
                    type="time"
                    className="form-control form-control-lg"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
                      <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zM3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8zm0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5z"/>
                    </svg>
                    Purpose of Consultation
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="e.g., General Checkup, Follow-up"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                      <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                    </svg>
                    Initial Symptoms (Optional)
                  </label>
                  <textarea
                    className="form-control form-control-lg"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe your symptoms..."
                    rows="3"
                  />
                </div>

                <div className="alert alert-info d-flex align-items-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                  </svg>
                  <div>
                    <strong>Selected:</strong> {date.toDateString()} at {time}
                  </div>
                </div>

                <button 
                  onClick={book}
                  disabled={loading || !selectedDoctor}
                  className="btn btn-lg w-100"
                  style={{ background: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)', color: 'white', border: 'none' }}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Booking...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                      </svg>
                      Confirm Appointment
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
