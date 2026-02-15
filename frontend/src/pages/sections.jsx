import { useNavigate } from "react-router-dom";
import "./Sections.css";

const sections = ["A", "B", "C", "D"];

const Sections = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">📚 Sections</h3>

      <div className="row g-4">
        {sections.map((sec) => (
          <div className="col-md-3" key={sec}>
            <div
              className="section-card"
              onClick={() => navigate(`/section/${sec}`)}
            >
              <h1>{sec}</h1>
              <p>View Students</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sections;
