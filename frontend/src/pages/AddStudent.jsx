import { useState } from "react";
import { addStudent } from "../services/StudentService";
import { useNavigate } from "react-router-dom";
import "./addstudent.css";


const AddStudent = () => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    section: "",
    marks: ""
  });
  const [showModal, setShowModal] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [alertMessage, setAlertMessage] = useState("");

  const validate = () => {
    const errs = {};

    if
      (!student.name) errs.name = "Name is required";

    if (!student.email) {
      errs.email = "Email is required";
    } else if (!/^[\w.-]+@gmail\.com$/i.test(student.email)) {
      errs.email = "Email must end with @gmail.com";
    }

    if (!student.section) errs.section = "Section is required";

    if (student.marks === "" || student.marks === null) {
      errs.marks = "Marks are required";
    } else if (student.marks < 0 || student.marks > 100) {
      errs.marks = "Marks must be between 0 and 100";
    }

    return errs;
  };

  const save = async (e) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    try {
      const res = await addStudent(student);

      if (!res.data) {
        setAlertMessage("Email already exists");
        return;
      }

      setAlertMessage("");
      setShowModal(true);

    } catch (error) {
      setAlertMessage("Email already exists");
    }
  };

  return (
    <div className="card shadow col-md-6 mx-auto mt-4">
      <div className="card-body">
        <h4>Add Student</h4>

        {alertMessage && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {alertMessage}
            <button
              type="button"
              className="btn-close"
              onClick={() => setAlertMessage("")}
            ></button>
          </div>
        )}


        {showModal && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Student Added</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>Do you want to add another student?</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setShowModal(false)}
                  >
                   Yes
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => {
                      setShowModal(false);
                      navigate("/students"); // Navigate after closing modal
                    }}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}



        <input
          className="form-control mb-1"
          placeholder="Name"
          value={student.name}
          onChange={(e) => setStudent({ ...student, name: e.target.value })}
        />
        {errors.name && <small className="text-danger">{errors.name}</small>}

        <input
          className="form-control mb-1"
          placeholder="Email"
          value={student.email}
          onChange={(e) => setStudent({ ...student, email: e.target.value })}
        />
        {errors.email && <small className="text-danger">{errors.email}</small>}

        <select
          className="form-select mb-1"
          value={student.section}
          onChange={(e) => setStudent({ ...student, section: e.target.value })}
        >
          <option value="">Select Section</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
        </select>
        {errors.section && <small className="text-danger">{errors.section}</small>}

        <input
          className="form-control mb-1"
          placeholder="Marks"
          type="number"
          value={student.marks}
          onChange={(e) => setStudent({ ...student, marks: e.target.value })}
        />
        {errors.marks && <small className="text-danger">{errors.marks}</small>}

        <button className="btn btn-primary w-100 mt-2" onClick={save}>
          Save
        </button>
      </div>
    </div>
  );
};

export default AddStudent;
