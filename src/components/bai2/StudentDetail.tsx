
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Student } from '../../types/student';
import './StudentDetail.css';

const StudentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentDetail = async () => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setStudent(response.data);
      } catch (error) {
        console.error("Error fetching student details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudentDetail();
  }, [id]);

  if (loading) return <p>Đang tải thông tin...</p>;
  if (!student) return <p>Không tìm thấy sinh viên.</p>;

  return (
    <div className="container">
      <h1>Chi tiết sinh viên</h1>
      <div className="student-detail">
        <p><strong>Tên:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Điện thoại:</strong> {student.phone}</p>
        <p><strong>Website:</strong> {student.website}</p>
      </div>
      <Link to="/bai2" className="back-link">← Quay lại danh sách</Link>
    </div>
  );
};

export default StudentDetail;