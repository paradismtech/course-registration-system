

/** AUTH */
export {
  loginUser
} from "./auth.service";

/** STUDENT */
export {
  getCourses,
  submitRegistration,
  getMyRegistrations
} from "./student.service";

/** HOD */
export {
  addCourse,
  getCourses as getHodCourses,
  getRegistrations,
  updateRegistration
} from "./hod.service";

/** DEAN */
export {
  createFaculty,
  createDepartment,
  createProgramme,
  assignHOD
} from "./dean.service";
