import React from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/StudentDetails.css";

const StudentDetails = () => {
  const { id } = useParams();

  const students = {
    1: {
      id: 1,
      name: "John Doe",
      grade: "A",
      email: "john@example.com",
      course: "math",
      phone: "(555) 123-4567",
      address: "123 Main St, Anytown, USA",
      enrollmentDate: "September 2023",
    },
    2: {
      id: 2,
      name: "Jane Smith",
      grade: "B",
      email: "jane@example.com",
      course: "science",
      phone: "(555) 234-5678",
      address: "456 Oak Ave, Somewhere, USA",
      enrollmentDate: "August 2023",
    },
    3: {
      id: 3,
      name: "Mike Johnson",
      grade: "A-",
      email: "mike@example.com",
      course: "math",
      phone: "(555) 345-6789",
      address: "789 Pine St, Elsewhere, USA",
      enrollmentDate: "September 2023",
    },
    4: {
      id: 4,
      name: "Sarah Wilson",
      grade: "B+",
      email: "sarah@example.com",
      course: "science",
      phone: "(555) 456-7890",
      address: "321 Elm St, Nowhere, USA",
      enrollmentDate: "August 2023",
    },
    5: {
      id: 5,
      name: "Tom Brown",
      grade: "A",
      email: "tom@example.com",
      course: "english",
      phone: "(555) 567-8901",
      address: "654 Birch St, Anywhere, USA",
      enrollmentDate: "September 2023",
    },
  };

  const student = students[id];

  if (!student) {
    return (
      <div className="student-not-found">
        <h3>Student Not Found</h3>
        <p>The student with ID {id} could not be found.</p>
        <Link to="/dashboard/students" className="back-link">
          ← Back to Students List
        </Link>
      </div>
    );
  }

  return (
    <div className="student-details">
      <div className="details-header">
        <h3>Student Details</h3>
        <Link to="/dashboard/students" className="back-link">
          ← Back to Students List
        </Link>
      </div>

      <div className="student-info">
        <div className="info-section">
          <h4>Personal Information</h4>
          <div className="info-grid">
            <div className="info-item">
              <strong>ID:</strong> {student.id}
            </div>
            <div className="info-item">
              <strong>Name:</strong> {student.name}
            </div>
            <div className="info-item">
              <strong>Email:</strong> {student.email}
            </div>
            <div className="info-item">
              <strong>Phone:</strong> {student.phone}
            </div>
            <div className="info-item">
              <strong>Address:</strong> {student.address}
            </div>
          </div>
        </div>

        <div className="info-section">
          <h4>Academic Information</h4>
          <div className="info-grid">
            <div className="info-item">
              <strong>Course:</strong> {student.course}
            </div>
            <div className="info-item">
              <strong>Grade:</strong>{" "}
              <span className="grade">{student.grade}</span>
            </div>
            <div className="info-item">
              <strong>Enrollment Date:</strong> {student.enrollmentDate}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
