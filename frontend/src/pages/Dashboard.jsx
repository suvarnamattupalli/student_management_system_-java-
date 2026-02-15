import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllStudents } from "../services/StudentService";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [totalStudents, setTotalStudents] = useState(0);

  useEffect(() => {
    getAllStudents().then(res => {
      setTotalStudents(res.data.length);
    });
  }, []);

  return (
    <div className="dashboard-container">
      {/* Total Students Card */}
      <div className="dashboard-card hover-card" onClick={() => navigate("/students")}>
        <div className="icon bg-primary">👨‍🎓</div>
        <h3>Total Students</h3>
        <p className="count">View →{totalStudents}</p>

      </div>

      {/* Sections Card */}
      <div
        className="dashboard-card hover-card"
        onClick={() => navigate("/sections")}
      >
        <div className="icon bg-success">📚</div>
        <h3>Sections</h3>
        <p className="count">View →</p>
      </div>

      {/* Top Marks Card */}
      {/* Top Marks Card */}
      <div
        className="dashboard-card hover-card"
        onClick={() => navigate("/top-marks")}
      >
        <div className="icon bg-warning">🏆</div>
        <h3>Top Marks</h3>
        <p className="count">View →</p>
      </div>


    </div>
  );
};

export default Dashboard;
