import api from "../api/axios";

// get courses for current student
export const getCourses = async () => {

  const response = await api.get(
    "/student/courses"
  );

  return response.data;
};

// submit registration
export const submitRegistration = async (
  payload
) => {

  const response = await api.post(
    "/student/register",
    payload
  );

  return response.data;
};

// get my registrations
export const getMyRegistrations = async () => {

  const response = await api.get(
    "/student/my-registration"
  );

  return response.data;
};