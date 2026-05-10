import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  getCourses,
  submitRegistration
} from "../../services/student.service";

const CourseRegistration = () => {

  const [courses, setCourses] =
    useState([]);

  const [selectedCourses, setSelectedCourses] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const links = [
    {
      label: "Dashboard",
      path: "/student"
    },
    {
      label: "Course Registration",
      path: "/student/register"
    },
    {
      label: "My Courses",
      path: "/student/courses"
    },
  ];

  // fetch courses
  useEffect(() => {

    const fetchCourses = async () => {

      try {

        const data = await getCourses();

        setCourses(data);

      } catch (err) {

        console.log(err);

      }
    };

    fetchCourses();

  }, []);

  // select course
  const toggleCourse = (courseId) => {

    setSelectedCourses((prev) => {

      if (prev.includes(courseId)) {

        return prev.filter(
          (id) => id !== courseId
        );
      }

      return [...prev, courseId];
    });
  };

  // submit registration
  const handleSubmit = async () => {

    try {

      setLoading(true);

      const payload = {
        courses: selectedCourses
      };

      const data =
        await submitRegistration(payload);

      setMessage(
        "Registration submitted successfully"
      );

      console.log(data);

    } catch (err) {

      console.log(err);

      setMessage("Registration failed");

    } finally {

      setLoading(false);

    }
  };

  return (

    <DashboardLayout
      title="Course Registration"
      links={links}
    >

      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-6">
          Available Courses
        </h2>

        {/* MESSAGE */}
        {
          message && (
            <div className="mb-4 bg-green-100 text-green-700 p-3 rounded">
              {message}
            </div>
          )
        }

        {/* COURSES */}
        <div className="space-y-4">

          {
            courses.map((course) => (

              <div
                key={course.id}
                className="border p-4 rounded-xl flex items-center justify-between"
              >

                <div>

                  <h3 className="font-bold">
                    {course.course_code}
                  </h3>

                  <p className="text-gray-500">
                    {course.title}
                  </p>

                </div>

                <input
                  type="checkbox"
                  checked={
                    selectedCourses.includes(
                      course.id
                    )
                  }
                  onChange={() =>
                    toggleCourse(course.id)
                  }
                />

              </div>

            ))
          }

        </div>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-6 bg-black text-white px-6 py-3 rounded-xl cursor-pointer disabled:bg-gray-400"
        >

          {
            loading
              ? "Submitting..."
              : "Submit Registration"
          }

        </button>

      </div>

    </DashboardLayout>

  );
};

export default CourseRegistration;