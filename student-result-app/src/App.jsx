import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [screen, setScreen] = useState("list");
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert(error.message);
    }
    setLoading(false);
  };

  const handleAddClick = () => {
    setSelectedStudent(null);
    setScreen("form");
  };

  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setScreen("form");
  };

  const handleViewClick = (student) => {
    setSelectedStudent(student);
    setScreen("details");
  };

  const handleSave = async (studentData) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert("Student updated successfully. Click Load Students to see changes.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully. Click Load Students to see changes.");
      }
      setSelectedStudent(null);
      setScreen("list");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this student?");
    if (!confirmed) {
      return;
    }
    try {
      await deleteStudent(id);
      alert("Student deleted successfully. Click Load Students to see changes.");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleBack = () => {
    setSelectedStudent(null);
    setScreen("list");
  };

  return (
    <div className="container">
      <h1>Student Result App</h1>

      {screen === "list" && (
        <StudentList
          students={students}
          loading={loading}
          onLoad={handleLoad}
          onAdd={handleAddClick}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          onView={handleViewClick}
        />
      )}

      {screen === "form" && (
        <StudentForm
          student={selectedStudent}
          onSave={handleSave}
          onCancel={handleBack}
        />
      )}

      {screen === "details" && (
        <StudentDetails student={selectedStudent} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
