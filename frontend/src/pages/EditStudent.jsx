import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStudentById, updateStudent } from "../services/StudentService";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    section: "",
    marks: ""
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadStudent = async () => {
      const res = await getStudentById(id);
      setStudent(res.data);
    };
    loadStudent();
  }, [id]);

  const validate = () => {
    const errs = {};

    if (!student.name) errs.name = "Name is required";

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

  const updateHandler = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    await updateStudent(id, student);
    navigate("/students");
  };

  return (
    <div className="card shadow col-md-6 mx-auto mt-4">
      <div className="card-body">
        <h4>Edit Student</h4>

        <input
          className="form-control mb-1"
          value={student.name}
          onChange={(e) => setStudent({ ...student, name: e.target.value })}
        />
        {errors.name && <small className="text-danger">{errors.name}</small>}

        <input
          className="form-control mb-1"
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
          type="number"
          value={student.marks}
          onChange={(e) => setStudent({ ...student, marks: e.target.value })}
        />
        {errors.marks && <small className="text-danger">{errors.marks}</small>}

        <button className="btn btn-success w-100 mt-2" onClick={updateHandler}>
          Update
        </button>
      </div>
    </div>
  );
};

export default EditStudent;
