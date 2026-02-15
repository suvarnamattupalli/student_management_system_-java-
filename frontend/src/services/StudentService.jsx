import axios from "axios";

const BASE_URL = "http://localhost:8000";

// ADD
export const addStudent = (student) => axios.post(`${BASE_URL}/`, student);

// GET ALL
export const getAllStudents = () => axios.get(`${BASE_URL}/`);

//top marks
export const getTopmarks=()=>axios.get(`${BASE_URL}/top-marks`);

// DELETE
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/${id}`);

// GET BY ID
export const getStudentById = (id) => axios.get(`${BASE_URL}/id/${id}`);

// UPDATE
export const updateStudent = (id, student) => axios.put(`${BASE_URL}/${id}`, student);

// PAGINATION + SEARCH + SORT
export const getStudentsPage = (page, size, keyword, sortBy, direction, searchType) => {
  return axios.get(`${BASE_URL}/page`, {
    params: { page, size, keyword, sortBy, direction, searchType }
  });
};

export const getStudentsBySection = (section) =>
  axios.get(`${BASE_URL}/section/${section}`);