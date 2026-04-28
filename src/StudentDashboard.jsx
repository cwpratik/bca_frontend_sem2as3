import React, { useState } from 'react';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const [student] = useState({
    id: 'STU001',
    name: 'John Doe',
    age: 18,
    email: 'abc@gmail.com',
    phone: '+91 1234567890',
    city: 'New Delhi',
    address: 'abc colony near xyz road New Delhi',
    semester: 1,
    photo: '/0f785d55cea2a407ac8c1d0c6ef19292.jpg',
    enrollmentDate: '2023-09-01',
    year: 'First Year',
    disciplinaryCharges: [
      { id: 1, date: '2024-03-15', offense: 'Late arrival to class', severity: 'Minor' },
      { id: 2, date: '2024-02-20', offense: 'Missing homework', severity: 'Minor' },
      { id: 3, date: '2024-01-10', offense: 'Disruption in class', severity: 'Moderate' }
    ],
    attendance: {
      totalDays: 180,
      presentDays: 165,
      absentDays: 10,
      lateDays: 5
    }
  });

  const attendancePercentage = ((student.attendance.presentDays / student.attendance.totalDays) * 100).toFixed(2);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
      </div>

      <div className="dashboard-content">
        {/* Student Info Card */}
        <div className="student-info-card">
          <div className="student-photo-section">
            <img src={student.photo} alt={student.name} className="student-photo" />
            <div className="student-id">ID: {student.id}</div>
          </div>

          <div className="student-details">
            <h2>{student.name}</h2>
            <p className="enrollment-info">{student.year}</p>

            <div className="details-grid">
              <div className="detail-item">
                <span className="label">Age:</span>
                <span className="value">{student.age} years</span>
              </div>
              <div className="detail-item">
                <span className="label">Semester:</span>
                <span className="value">{student.semester}</span>
              </div>
              <div className="detail-item">
                <span className="label">Email:</span>
                <span className="value">{student.email}</span>
              </div>
              <div className="detail-item">
                <span className="label">Phone:</span>
                <span className="value">{student.phone}</span>
              </div>
              <div className="detail-item">
                <span className="label">City:</span>
                <span className="value">{student.city}</span>
              </div>
              <div className="detail-item full-width">
                <span className="label">Address:</span>
                <span className="value">{student.address}</span>
              </div>
            </div>

            <div className="attendance-section">
              <h3>Attendance</h3>
              <div className="attendance-info">
                <div className="attendance-item">
                  <span className="attendance-label">Days Present:</span>
                  <span className="attendance-value">{student.attendance.presentDays}</span>
                </div>
                <div className="attendance-item">
                  <span className="attendance-label">Days Absent:</span>
                  <span className="attendance-value">{student.attendance.absentDays}</span>
                </div>
                <div className="attendance-item">
                  <span className="attendance-label">Days Late:</span>
                  <span className="attendance-value">{student.attendance.lateDays}</span>
                </div>
                <div className="attendance-item">
                  <span className="attendance-label">Total Days:</span>
                  <span className="attendance-value">{student.attendance.totalDays}</span>
                </div>
                <div className="attendance-item percentage">
                  <span className="attendance-label">Attendance Rate:</span>
                  <span className="attendance-value">{attendancePercentage}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disciplinary Charges Section */}
        <div className="section-card">
          <h3>Disciplinary Charges</h3>
          <div className="disciplinary-content">
            {student.disciplinaryCharges.length > 0 ? (
              <div className="charges-list">
                {student.disciplinaryCharges.map((charge) => (
                  <div key={charge.id} className="charge-item">
                    <div className="charge-offense">{charge.offense}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-records">No disciplinary charges on record.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
