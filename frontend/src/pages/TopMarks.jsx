import { useEffect, useState } from "react";
import "./TopMarks.css";
import { getTopmarks } from "../services/StudentService";

const TopMarks = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getTopmarks()
      .then(res => setStudents(res.data));
  }, []);

  return (
    <div className="container mt-4">
  <h4 className="mb-4 text-center topmarks-title">🏆 Top Marks</h4>

  <div className="row">
    {students.map((s) => (
      <div key={s.id} className="col-md-4 mb-3">
        <div className="card shadow-sm text-center p-4 topmark-card">
          
          <div className="topmark-icon mb-2">🏆</div>

          <h5 className="topmark-name">{s.name}</h5>

          <small className="text-muted">{s.email}</small>

          <div className="mt-3">
            <span className="badge bg-warning text-dark topmark-badge">
              Marks: {s.marks}
            </span>
          </div>

          <div className="mt-2 text-secondary topmark-section">
            Section <b>{s.section}</b>
          </div>

        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default TopMarks;
