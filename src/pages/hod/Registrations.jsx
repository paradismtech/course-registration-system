import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  getRegistrations,
  updateRegistration
} from "../../services/hod.service";

const RegistrationsPage = () => {

  const [registrations, setRegistrations] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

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

  // fetch registrations
  useEffect(() => {

    const fetchRegistrations = async () => {

      try {

        const data =
          await getRegistrations();

        setRegistrations(data);

      } catch (err) {

        console.log(err);

      }
    };

    fetchRegistrations();

  }, []);

  // approve/reject
  const handleUpdate = async (
    registrationId,
    status
  ) => {

    try {

      setLoading(true);

      await updateRegistration({
        registration_id: registrationId,
        status
      });

      // update UI instantly
      setRegistrations((prev) =>
        prev.map((reg) => {

          if (reg.id === registrationId) {

            return {
              ...reg,
              status
            };
          }

          return reg;
        })
      );

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  };

  return (

    <DashboardLayout
      title="Student Registrations"
      links={links}
    >

      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-6">
          Pending Registrations
        </h2>

        <div className="space-y-6">

          {
            registrations.map((reg) => (

              <div
                key={reg.id}
                className="border rounded-2xl p-5"
              >

                {/* STUDENT INFO */}
                <div className="mb-4">

                  <h3 className="text-xl font-bold">
                    {reg.student_name}
                  </h3>

                  <p className="text-gray-500">
                    {reg.matric_no}
                  </p>

                </div>

                {/* COURSES */}
                <div className="mb-4">

                  <h4 className="font-bold mb-2">
                    Courses
                  </h4>

                  <div className="grid grid-cols-2 gap-2">

                    {
                      reg.courses?.map((course) => (

                        <div
                          key={course.id}
                          className="bg-gray-100 p-3 rounded-lg"
                        >

                          <p className="font-semibold">
                            {course.course_code}
                          </p>

                          <p className="text-sm text-gray-500">
                            {course.title}
                          </p>

                        </div>

                      ))
                    }

                  </div>

                </div>

                {/* STATUS */}
                <div className="mb-4">

                  <span
                    className={`
                      px-3 py-1 rounded-full text-sm font-bold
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

                {/* ACTIONS */}
                {
                  reg.status === "PENDING" && (

                    <div className="flex gap-4">

                      <button
                        disabled={loading}
                        onClick={() =>
                          handleUpdate(
                            reg.id,
                            "APPROVED"
                          )
                        }
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                      >
                        Approve
                      </button>

                      <button
                        disabled={loading}
                        onClick={() =>
                          handleUpdate(
                            reg.id,
                            "REJECTED"
                          )
                        }
                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Reject
                      </button>

                    </div>

                  )
                }

              </div>

            ))
          }

        </div>

      </div>

    </DashboardLayout>

  );
};

export default RegistrationsPage;