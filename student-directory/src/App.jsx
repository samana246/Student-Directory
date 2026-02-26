import { useState, useEffect } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard";
import Input from "./components/Input";
import Button from "./components/Button";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [grade, setGrade] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !course || !grade) return;

    const newStudent = {
      id: Date.now(),
      name,
      course,
      grade: Number(grade),
      isPresent: true,
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
    setGrade("");
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const handleToggle = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, isPresent: !s.isPresent } : s
      )
    );
  };

  const filteredStudents = students
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((s) => {
      if (filter === "present") return s.isPresent;
      if (filter === "absent") return !s.isPresent;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "grade") return b.grade - a.grade;
      return 0;
    });

  return (
    <div className="app">
      <div className="glass-container">
        <h1 className="title">Student Directory</h1>

        <div className="toolbar">
          <Input
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="grade">Sort by Grade</option>
          </select>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
          <Button type="submit">Add Student</Button>
        </form>

        {filteredStudents.length === 0 ? (
          <p className="empty">No students found.</p>
        ) : (
          <div className="grid">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;