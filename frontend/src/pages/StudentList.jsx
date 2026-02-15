import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getStudentsPage, deleteStudent } from "../services/StudentService";
import "./studentlist.css";


const StudentList = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const sectionParam = params.get("sections");
  const [students, setStudents] = useState([]);
  const [keyword, setKeyword] = useState(sectionParam || "");
  const [searchType, setSearchType] = useState(sectionParam ? "section" : "name");
  const [sortBy, setSortBy] = useState("id");
  const [direction, setDirection] = useState("desc");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);


  const loadPage = async (p = 0, kw = keyword, sb = sortBy, dir = direction, st = searchType) => {
    try {
      setLoading(true);
      const res = await getStudentsPage(p, 5, kw, sb, dir, st);
      setStudents(res.data.content);
      setPage(res.data.number);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    loadPage();
    // eslint-disable-next-line
  }, []);

  const searchHandler = () => {
    loadPage(0, keyword, sortBy, direction, searchType);
  };


  const sortHandler = (e) => {
    const [sb, dir] = e.target.value.split("-");
    setSortBy(sb);
    setDirection(dir);
    loadPage(0, keyword, sb, dir, searchType);
  };


  const refreshHandler = () => {
    setKeyword("");          // Clear search
    setSearchType("name");   // Reset search type
    setSortBy("name");      // Reset sort
    setDirection("asc");     // Reset direction
    loadPage(0, "", "marks", "asc");
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <h4>Student List {sectionParam ? `(Section ${sectionParam})` : ""}</h4>

        {/* SEARCH + SORT */}
        <div className="row mb-3 align-items-end">
          <div className="col-md-3">
            <select
              className="form-select"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="section">Section</option>
              <option value="marks">Marks</option>
            </select>
          </div>

          <div className="col-md-7">
            {searchType === "section" ? (
              <select
                className="form-select"
                value={keyword}
                onChange={(e) => {
                  const value = e.target.value;
                  setKeyword(value);
                  loadPage(0, value, sortBy, direction, "section");
                }}
              >
                <option value="">Select Section</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            ) : (
              <input
                className="form-control"
                type={searchType === "marks" ? "number" : "text"}
                placeholder={`Search by ${searchType}`}
                value={keyword}
                onChange={(e) => {
                  const value = e.target.value;
                  setKeyword(value);
                  loadPage(0, value, sortBy, direction, searchType);
                }}
              />
            )}
          </div>

          <div className="col-md-2">
            <Link to="/add" className="btn btn-success w-100">
              Add
            </Link>
          </div>

        </div>

        {/* TABLE */}
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  const newDirection = direction === "asc" ? "desc" : "asc";
                  setSortBy("name");
                  setDirection(newDirection);
                  loadPage(0, keyword, "name", newDirection, searchType);
                }}
              >
                Name {direction === "asc" ? "↑" : "↓"}
              </th>

              <th>Email</th>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  const newDirection = direction === "asc" ? "desc" : "asc";
                  setSortBy("section");
                  setDirection(newDirection);
                  loadPage(0, keyword, "section", newDirection, searchType);
                }}
              >
                Section {sortBy === "section" ? (direction === "asc" ? "↑" : "↓") : ""}
              </th>

              <th
                style={{ cursor: "pointer", minWidth: "100px" }}
                onClick={() => {
                  const newDirection = direction === "asc" ? "desc" : "asc";
                  setSortBy("marks");
                  setDirection(newDirection);
                  loadPage(0, keyword, "marks", newDirection, searchType);
                }}
              >
                Marks {sortBy === "marks" && (direction === "asc" ? "↑" : "↓")}
              </th>

              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center">
                  Loading...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-danger">
                  No Records Found
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.section}</td>
                  <td>{s.marks}</td>
                  <td>
                    <Link
                      to={`/edit/${s.id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={async () => {
                        await deleteStudent(s.id);
                        loadPage(page);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>

        {/* PAGINATION */}
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-secondary me-2"
            disabled={page === 0}
            onClick={() => loadPage(page - 1)}
          >
            Prev
          </button>
          <span className="align-self-center">
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="btn btn-secondary ms-2"
            disabled={page + 1 >= totalPages}
            onClick={() => loadPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentList;
