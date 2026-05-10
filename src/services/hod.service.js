import api from "../api/axios";

// add course
export const createCourse = async (payload) => {

  const response = await api.post(
    "/hod/course",
    {
      title: payload.title,
      code: payload.course_code,
      unit: payload.unit,
      level: payload.level,
      semester: payload.semester,
      programme_id: payload.programme_id
    }
  );

  return response.data;
};
// get courses
export const getHodCourses = async () => {

  const response = await api.get(
    "/hod/courses"
  );

  return response.data;
};

// get pending registrations
export const getRegistrations = async () => {

  const response = await api.get(
    "/hod/registrations"
  );

  return response.data;
};

// approve/reject registration
export const updateRegistration = async (payload) => {

  const response = await api.put(
    "/hod/registrations",
    payload
  );

  return response.data;
};
// get programmes
export const getProgrammes = async () => {

  const response = await api.get(
    "/hod/programmes"
  );

  return response.data;
};