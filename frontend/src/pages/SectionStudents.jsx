import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudentsPage } from "../services/StudentService";
import "./SectionStudents.css";

const SectionStudents = () => {
  const { section } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudentsPage(0, 50, section, "name", "asc", "section")
      .then((res) => setStudents(res.data.content));
  }, [section]);

  return (
    <div className="container mt-4">
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h3>👨‍🎓 Section {section} Students</h3>
    <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
      ⬅ Back
    </button>
  </div>

  <div className="row g-3">
    {students.map((s) => (
      <div className="col-12" key={s.id}>
        <div className="student-card">
          <h5 className="mb-1"> id {s.id} – {s.name}</h5>
          <p className="text-muted mb-2">{s.email}</p>

          <div className="info d-flex justify-content-between">
            <span>
              Section: <strong>{s.section}</strong>
            </span>
            <span>
              Marks: <strong>{s.marks}</strong>
            </span>
          </div>
        </div>
      </div>
    ))}
  </div>

  {students.length === 0 && (
    <p className="text-center text-muted mt-4">
      No students found in this section
    </p>
  )}
</div>

  );
};

export default SectionStudents;
