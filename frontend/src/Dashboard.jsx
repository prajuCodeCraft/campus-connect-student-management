
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

import StudentTable from '../components/StudentTable';
import StudentForm from '../components/StudentForm';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';

import {
  Users,
  Building2,
  CalendarCheck,
  Trophy,
  Search,
} from 'lucide-react';

const API_URL = 'http://localhost:5000/api/students';

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // GET - Fetch students from MySQL
  const fetchStudents = useCallback(async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data.students || []);
    } catch (error) {
      console.error('Error fetching students:', error);
      alert('Unable to fetch students from database.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // POST - Register student
  const handleAddStudent = async (newStudent) => {
    try {
      await axios.post(API_URL, {
        ...newStudent,
        status: 'Active',
      });

      await fetchStudents();
      alert('Student registered successfully!');
    } catch (error) {
      console.error('Registration error:', error);
      alert(error.response?.data?.message || 'Registration failed!');
    }
  };

  // Select student for editing
  const handleEditStudent = (student) => {
    setEditingStudent(student);
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    });
  };

  // PUT - Update student
  const handleUpdateStudent = async (updatedStudent) => {
    try {
      await axios.put(`${API_URL}/${updatedStudent.id}`, {
        name: updatedStudent.name,
        email: updatedStudent.email,
        phone: updatedStudent.phone,
        department: updatedStudent.department,
        year: updatedStudent.year,
        status: updatedStudent.status || 'Active',
      });

      await fetchStudents();
      setEditingStudent(null);
      alert('Student details updated successfully!');
    } catch (error) {
      console.error('Update error:', error);
      alert(error.response?.data?.message || 'Update failed!');
    }
  };

  // DELETE - Remove student
  const handleDeleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);

      await fetchStudents();

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }

      alert('Student deleted successfully!');
    } catch (error) {
      console.error('Delete error:', error);
      alert(error.response?.data?.message || 'Delete failed!');
    }
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    [
      student.name,
      student.email,
      student.id,
      student.department,
      student.year,
    ].some((value) =>
      String(value ?? '').toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="app">
      <Sidebar />

      <div className="dashboard-main">
        <Navbar />

        <main className="dashboard-content">
          <div className="welcome-section">
            <h1>Dashboard Overview</h1>
            <p>
              Welcome back! Here's what's happening on your campus.
            </p>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Total Students"
              value={students.length}
              icon={<Users size={22} />}
              color="#3B82F6"
              description="Registered students"
            />

            <StatCard
              title="Departments"
              value="08"
              icon={<Building2 size={22} />}
              color="#8B5CF6"
              description="Active departments"
            />

            <StatCard
              title="Attendance"
              value="92%"
              icon={<CalendarCheck size={22} />}
              color="#10B981"
              description="Average attendance"
            />

            <StatCard
              title="Achievements"
              value="156"
              icon={<Trophy size={22} />}
              color="#F59E0B"
              description="Total achievements"
            />
          </div>

          <div className="student-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by name, email, ID or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Loading students...</p>
          ) : (
            <StudentTable
              students={filteredStudents}
              onEditStudent={handleEditStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          <StudentForm
            onAddStudent={handleAddStudent}
            editingStudent={editingStudent}
            onUpdateStudent={handleUpdateStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
