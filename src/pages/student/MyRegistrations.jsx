import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  getMyRegistrations
} from "../../services/student.service";

const MyRegistrations = () => {

  const [registrations, setRegistrations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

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

  // fetch registrations
  useEffect(() => {

    const fetchRegistrations = async () => {

      try {

        const data =
          await getMyRegistrations();

        setRegistrations(data);

      } catch (err) {

        console.log(err);

      } finally {

        setLoading(false);

      }
    };

    fetchRegistrations();

  }, []);

  return (

    <DashboardLayout
      title="My Registrations"
      links={links}
    >

      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-6">
          Registered Courses
        </h2>

        {
          loading ? (

            <p>Loading...</p>

          ) : registrations.length === 0 ? (

            <p className="text-gray-500">
              No registrations found
            </p>

          ) : (

            <div className="space-y-6">

              {
                registrations.map((reg) => (

                  <div
                    key={reg.id}
                    className="border rounded-2xl p-5"
                  >

                    {/* STATUS */}
                    <div className="mb-4 flex items-center justify-between">

                      <div>

                        <p className="font-bold">
                          Registration ID:
                          {" "}
                          {reg.id}
                        </p>

                        <p className="text-gray-500">
                          Semester:
                          {" "}
                          {
                            reg.semester === 1
                              ? "First"
                              : "Second"
                          }
                        </p>

                      </div>

                      <span
                        className={`
                          px-4 py-2 rounded-full text-sm font-bold
                          ${
                            reg.status === "APPROVED"
                              ? "bg-green-100 text-green-700"
                              : reg.status === "REJECTED"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                          }
                        `}
                      >

                        {reg.status}

                      </span>

                    </div>

                    {/* COURSES */}
                    <div className="grid grid-cols-2 gap-4">

                      {
                        reg.courses?.map((course) => (

                          <div
                            key={course.id}
                            className="bg-gray-100 p-4 rounded-xl"
                          >

                            <h3 className="font-bold">
                              {course.course_code}
                            </h3>

                            <p className="text-gray-500">
                              {course.title}
                            </p>

                            <p className="text-sm mt-2">
                              {course.units} Units
                            </p>

                          </div>

                        ))
                      }

                    </div>

                  </div>

                ))
              }

            </div>

          )
        }

      </div>

    </DashboardLayout>

  );
};

export default MyRegistrations;