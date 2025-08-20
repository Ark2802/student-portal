import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../styles/Students.css";

const Students = () => {
  const students = [
    {
      id: 1,
      name: "John Doe",
      grade: "A",
      email: "john@example.com",
      course: "math",
    },
    {
      id: 2,
      name: "Jane Smith",
      grade: "B",
      email: "jane@example.com",
      course: "science",
    },
    {
      id: 3,
      name: "Mike Johnson",
      grade: "A-",
      email: "mike@example.com",
      course: "math",
    },
    {
      id: 4,
      name: "Sarah Wilson",
      grade: "B+",
      email: "sarah@example.com",
      course: "science",
    },
    {
      id: 5,
      name: "Tom Brown",
      grade: "A",
      email: "tom@example.com",
      course: "english",
    },
  ];

  const [searchParams, setSearchParams] = useSearchParams();
  const course = searchParams.get("course");

  const filteredStudents = course
    ? students.filter(
        (student) => student.course.toLowerCase() === course.toLowerCase()
      )
    : students;

  const handleCourseFilter = (selectedCourse) => {
    if (selectedCourse) {
      setSearchParams({ course: selectedCourse });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="students-container">
      <h3>Students List</h3>

      <div className="filter-section">
        <label htmlFor="course-filter">Filter by course:</label>
        <select
          id="course-filter"
          value={course || ""}
          onChange={(e) => handleCourseFilter(e.target.value)}
          className="course-select"
        >
          <option value="">All Courses</option>
          <option value="math">Mathematics</option>
          <option value="science">Science</option>
          <option value="english">English</option>
        </select>
      </div>

      {course && (
        <p className="filter-info">
          Showing students in: <strong>{course}</strong>
        </p>
      )}

      <div className="students-list">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div key={student.id} className="student-card">
              <Link
                to={`/dashboard/students/${student.id}`}
                className="student-link"
              >
                <h4>{student.name}</h4>
                <p>Grade: {student.grade}</p>
                <p>Course: {student.course}</p>
              </Link>
            </div>
          ))
        ) : (
          <p className="no-students">
            No students found for the selected course.
          </p>
        )}
      </div>
    </div>
  );
};

export default Students;
