import Badge from "./Badge";
import Button from "./Button";

function StudentCard({ student, onDelete, onToggle }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p className="course">{student.course}</p>
      <p className="grade">Grade: {student.grade}</p>

      <div className="badges">
        <span onClick={() => onToggle(student.id)}>
          {student.isPresent ? (
            <Badge type="success">Present</Badge>
          ) : (
            <Badge type="danger">Absent</Badge>
          )}
        </span>

        {student.grade >= 90 && (
          <Badge type="highlight">Top Performer</Badge>
        )}
      </div>

      <Button variant="danger" onClick={() => onDelete(student.id)}>
        Delete
      </Button>
    </div>
  );
}

export default StudentCard;