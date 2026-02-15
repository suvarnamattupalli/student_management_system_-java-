import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

import Dashboard from "./pages/Dashboard";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import Sections from "./pages/sections";
import SectionStudents from "./pages/SectionStudents";
import TopMarks from "./pages/TopMarks";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Private */}
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/students" element={<PrivateRoute><StudentList /></PrivateRoute>} />
          <Route path="/add" element={<PrivateRoute><AddStudent /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><EditStudent /></PrivateRoute>} />
          <Route path="/sections" element={<PrivateRoute><Sections /></PrivateRoute>} />
          <Route path="/section/:section" element={<PrivateRoute><SectionStudents /></PrivateRoute>} />
          <Route path="/top-marks" element={<PrivateRoute><TopMarks /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
