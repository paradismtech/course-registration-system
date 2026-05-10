import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  createCourse,
  getHodCourses,
  getProgrammes
} from "../../services/hod.service";

const ManageCourses = () => {

  const [courses, setCourses] =
    useState([]);

  const [formData, setFormData] =
    useState({
      course_code: "",
      title: "",
      unit: "",
      programme_id: "",
      level: "",
      semester: ""
    });

  const [message, setMessage] =
    useState("");

  const [programmes, setProgrammes] =
    useState([]);

  const links = [
    {
      label: "Dashboard",
      path: "/hod"
    },
    {
      label: "Manage Courses",
      path: "/hod/courses"
    },
    {
      label: "Registrations",
      path: "/hod/registrations"
    }
  ];

  // fetch courses
  const fetchCourses = async () => {

    try {

      const data =
        await getHodCourses();

      setCourses(data);

    } catch (err) {

      console.log(err);

    }
  };

  const fetchProgrammes = async () => {

  try {

    const data =
      await getProgrammes();

    setProgrammes(data);

  } catch (err) {

    console.log(err);

  }
};

  useEffect(() => {

    fetchCourses();

    fetchProgrammes();

  }, []);

  // handle form
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit course
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await createCourse(formData);

      setMessage(
        "Course created successfully"
      );

      setFormData({
        course_code: "",
        title: "",
        unit: "",
        programme_id: "",
        level: "",
        semester: ""
      });

      fetchCourses();

    } catch (err) {

      console.log(err);

      setMessage("Failed to create course");

    }
  };

  return (

    <DashboardLayout
      title="Manage Courses"
      links={links}
    >

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* FORM */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6">
            Upload Course
          </h2>

          {
            message && (
              <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
                {message}
              </div>
            )
          }

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="text"
              name="course_code"
              placeholder="Course Code"
              value={formData.course_code}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />

            <input
              type="text"
              name="title"
              placeholder="Course Title"
              value={formData.title}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />

            <input
              type="number"
              name="unit"
              placeholder="Units"
              value={formData.unit}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />

            <select
              name="programme_id"
              value={formData.programme_id}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            >

              <option value="">
                Select Programme
              </option>

              {
                programmes.map((programme) => (

                  <option
                    key={programme.id}
                    value={programme.id}
                  >
                    {programme.name}
                  </option>

                ))
              }

            </select>

            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            >

              <option value="">
                Select Level
              </option>

              <option value="100">
                100 Level
              </option>

              <option value="200">
                200 Level
              </option>

              <option value="300">
                300 Level
              </option>

              <option value="400">
                400 Level
              </option>

              <option value="500">
                500 Level
              </option>

            </select>

            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            >

              <option value="">
                Select Semester
              </option>

              <option value="1">
                First Semester
              </option>

              <option value="2">
                Second Semester
              </option>

            </select>

            <button
              className="bg-black text-white px-6 py-3 rounded-xl w-full"
            >
              Create Course
            </button>

          </form>

        </div>

        {/* COURSES */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold mb-6">
            Uploaded Courses
          </h2>

          <div className="space-y-4">

            {
              courses.map((course) => (

                <div
                  key={course.id}
                  className="border p-4 rounded-xl"
                >

                  <div className="flex justify-between items-center">

                    <div>

                      <h3 className="font-bold">
                        {course.code}
                      </h3>

                      <p className="text-gray-500">
                        {course.title}
                      </p>

                    </div>

                    <div className="text-right">

                      <p>
                        {course.unit} Units
                      </p>

                      <p className="text-sm text-gray-500">
                        {course.level}L
                        {" • "}
                        Semester {course.semester}
                      </p>

                    </div>

                  </div>

                </div>

              ))
            }

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
};

export default ManageCourses;