import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../../layouts/DashboardLayout";

import {
  createFaculty,
  createDepartment,
  createProgramme,
  getStructure
} from "../../services/dean.service";

const DeanManagement = () => {

  const [structure, setStructure] =
    useState([]);

  const [facultyName, setFacultyName] =
    useState("");

  const [departmentData, setDepartmentData] =
    useState({
      name: "",
      faculty_id: ""
    });

  const [programmeData, setProgrammeData] =
    useState({
      name: "",
      duration: "",
      department_id: ""
    });

  const links = [
    {
      label: "Dashboard",
      path: "/dean"
    },
    {
      label: "Management",
      path: "/dean/manage"
    },
    {
      label: "Assign HOD",
      path: "/dean/assign-hod"
    }
  ];

  // fetch structure
  const fetchStructure = async () => {

    try {

      const data =
        await getStructure();

      setStructure(data);

    } catch (err) {

      console.log(err);

    }
  };

  useEffect(() => {

    const loadStructure = async () => {
      await fetchStructure();
    };

    loadStructure();

  }, []);

  // create faculty
  const handleFaculty = async (e) => {

    e.preventDefault();

    try {

      await createFaculty({
        name: facultyName
      });

      setFacultyName("");

      fetchStructure();

    } catch (err) {

      console.log(err);

    }
  };

  // create department
  const handleDepartment = async (
    e
  ) => {

    e.preventDefault();

    try {

      await createDepartment(
        departmentData
      );

      setDepartmentData({
        name: "",
        faculty_id: ""
      });

      fetchStructure();

    } catch (err) {

      console.log(err);

    }
  };

  // create programme
  const handleProgramme = async (
    e
  ) => {

    e.preventDefault();

    try {

      await createProgramme(
        programmeData
      );

      setProgrammeData({
        name: "",
        duration: "",
        department_id: ""
      });

      fetchStructure();

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <DashboardLayout
      title="Dean Management"
      links={links}
    >

      <div className="grid grid-cols-2 gap-8">

        {/* LEFT */}
        <div className="space-y-8">

          {/* FACULTY */}
          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Create Faculty
            </h2>

            <form
              onSubmit={handleFaculty}
              className="space-y-4"
            >

              <input
                type="text"
                placeholder="Faculty Name"
                value={facultyName}
                onChange={(e) =>
                  setFacultyName(
                    e.target.value
                  )
                }
                className="border p-3 rounded w-full"
              />

              <button
                className="bg-black text-white px-5 py-3 rounded-xl"
              >
                Create Faculty
              </button>

            </form>

          </div>

          {/* DEPARTMENT */}
          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Create Department
            </h2>

            <form
              onSubmit={handleDepartment}
              className="space-y-4"
            >

              <input
                type="text"
                placeholder="Department Name"
                value={departmentData.name}
                onChange={(e) =>
                  setDepartmentData({
                    ...departmentData,
                    name: e.target.value
                  })
                }
                className="border p-3 rounded w-full"
              />

              <select
                value={
                  departmentData.faculty_id
                }
                onChange={(e) =>
                  setDepartmentData({
                    ...departmentData,
                    faculty_id:
                      e.target.value
                  })
                }
                className="border p-3 rounded w-full"
              >

                <option value="">
                  Select Faculty
                </option>

                {
                  structure.map((faculty) => (

                    <option
                      key={faculty.id}
                      value={faculty.id}
                    >
                      {faculty.name}
                    </option>

                  ))
                }

              </select>

              <button
                className="bg-black text-white px-5 py-3 rounded-xl"
              >
                Create Department
              </button>

            </form>

          </div>

          {/* PROGRAMME */}
          <div className="bg-white p-6 rounded-2xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Create Programme
            </h2>

            <form
              onSubmit={handleProgramme}
              className="space-y-4"
            >

              <input
                type="text"
                placeholder="Programme Name"
                value={programmeData.name}
                onChange={(e) =>
                  setProgrammeData({
                    ...programmeData,
                    name: e.target.value
                  })
                }
                className="border p-3 rounded w-full"
              />

              <input
                type="number"
                placeholder="Duration"
                value={
                  programmeData.duration
                }
                onChange={(e) =>
                  setProgrammeData({
                    ...programmeData,
                    duration:
                      e.target.value
                  })
                }
                className="border p-3 rounded w-full"
              />

              <select
                value={
                  programmeData.department_id
                }
                onChange={(e) =>
                  setProgrammeData({
                    ...programmeData,
                    department_id:
                      e.target.value
                  })
                }
                className="border p-3 rounded w-full"
              >

                <option value="">
                  Select Department
                </option>

                {
                  structure.flatMap(
                    (faculty) =>
                      faculty.departments || []
                  ).map((department) => (

                    <option
                      key={department.id}
                      value={department.id}
                    >
                      {department.name}
                    </option>

                  ))
                }

              </select>

              <button
                className="bg-black text-white px-5 py-3 rounded-xl"
              >
                Create Programme
              </button>

            </form>

          </div>

        </div>

        {/* RIGHT */}
        <div className="bg-white p-6 rounded-2xl shadow overflow-auto">

          <h2 className="text-2xl font-bold mb-6">
            Academic Structure
          </h2>

          <div className="space-y-6">

            {
              structure.map((faculty) => (

                <div
                  key={faculty.id}
                  className="border rounded-2xl p-5"
                >

                  <h3 className="text-xl font-bold mb-4">
                    {faculty.name}
                  </h3>

                  {
                    faculty.departments?.map(
                      (department) => (

                        <div
                          key={department.id}
                          className="ml-4 mb-4"
                        >

                          <h4 className="font-semibold">
                            • {department.name}
                          </h4>

                          <div className="ml-6 mt-2">

                            {
                              department.programmes?.map(
                                (programme) => (

                                  <p
                                    key={
                                      programme.id
                                    }
                                    className="text-gray-600"
                                  >
                                    - {programme.name}
                                    {" "}
                                    (
                                    {
                                      programme.duration
                                    }
                                    yrs)
                                  </p>

                                )
                              )
                            }

                          </div>

                        </div>

                      )
                    )
                  }

                </div>

              ))
            }

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
};

export default DeanManagement;