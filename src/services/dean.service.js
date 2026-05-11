import api from "../api/axios";

// create faculty
export const createFaculty = async (payload) => {

  const response = await api.post(
    "/dean/faculty",
    payload
  );

  return response.data;
};

// create department
export const createDepartment = async (payload) => {

  const response = await api.post(
    "/dean/department",
    payload
  );

  return response.data;
};

// create programme
export const createProgramme = async (payload) => {

  const response = await api.post(
    "/dean/programme",
    payload
  );

  return response.data;
};
// get departments
export const getDepartments = async () => {

  const response = await api.get(
    "/dean/departments"
  );

  return response.data;
};

// get hods
export const getHods = async () => {

  const response = await api.get(
    "/dean/hods"
  );

  return response.data;
};

// assign HOD
export const assignHOD = async (payload) => {

  const response = await api.post(
    "/dean/assign-hod",
    payload
  );

  return response.data;
};

// get structure
export const getStructure = async () => {

  const response = await api.get(
    "/dean/structure"
  );

  return response.data;
};