import { useState } from "react";

function StudentForm({ student, onSave, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? student.marks : "");
  const [grade, setGrade] = useState(student ? student.grade : "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || section.trim() === "" || grade === "") {
      setError("Please fill all the fields");
      return;
    }

    const marksNumber = Number(marks);
    if (marks === "" || marksNumber < 0 || marksNumber > 100) {
      setError("Marks must be between 0 and 100");
      return;
    }

    setError("");
    onSave({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: marksNumber,
      grade: grade,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      {error && <p className="error">{error}</p>}

      <label>Name</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

      <label>Section</label>
      <input type="text" value={section} onChange={(e) => setSection(e.target.value)} />

      <label>Marks</label>
      <input type="number" value={marks} onChange={(e) => setMarks(e.target.value)} />

      <label>Grade</label>
      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="">Select grade</option>
        <option value="A+">A+</option>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
        <option value="D">D</option>
        <option value="F">F</option>
      </select>

      <div className="toolbar">
        <button type="submit">{student ? "Save Changes" : "Add Student"}</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
