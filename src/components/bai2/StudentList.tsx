import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Student } from '../../types/student';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setStudents(response.data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <p>Đang tải danh sách...</p>;

  return (
    <>
      <Link to="/" className="back-to-home-btn">
        &#8592;
      </Link>
      <div className="container">
        <h1>Danh sách sinh viên</h1>
        <ul className="student-list">
          {students.map((student) => (
            <li key={student.id}>
              <Link to={`/students/${student.id}`}>{student.name}</Link> - {student.email}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default StudentList;