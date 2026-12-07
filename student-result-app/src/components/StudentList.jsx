import { useState } from "react";

function StudentList({ students, loading, onLoad, onAdd, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");

  let visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sortOrder === "high") {
    visibleStudents = [...visibleStudents].sort((a, b) => b.marks - a.marks);
  } else if (sortOrder === "low") {
    visibleStudents = [...visibleStudents].sort((a, b) => a.marks - b.marks);
  }

  return (
    <div>
      <div className="toolbar">
        <button onClick={onLoad}>Load Students</button>
        <button onClick={onAdd}>Add Student</button>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="none">Sort by marks</option>
          <option value="high">Highest first</option>
          <option value="low">Lowest first</option>
        </select>
      </div>

      {loading && <p>Loading...</p>}

      {!loading && students.length === 0 && (
        <p>No students to show. Click Load Students.</p>
      )}

      {!loading && students.length > 0 && visibleStudents.length === 0 && (
        <p>No student matches your search.</p>
      )}

      {visibleStudents.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td>
                  <button onClick={() => onView(student)}>View</button>
                  <button onClick={() => onEdit(student)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
