import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { Link } from "react-router-dom";
import { getStructure } from "../../services/dean.service";

const DeanDashboard = () => {

  const [structure, setStructure] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const links = [
    {
      label: "Dashboard",
      path: "/dean"
    },
    {
      label: "Manage Programmes",
      path: "/dean/manage"
    },
    {
      label: "Assign HOD",
      path: "/dean/assign-hod"
    }
  ];

  useEffect(() => {
    const fetchStructure = async () => {
      try {
        const data = await getStructure();
        setStructure(data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchStructure();
  }, []);

  const facultyCount = structure.length;
  const departmentCount = structure.reduce(
    (total, faculty) => total + (faculty.departments?.length ?? 0),
    0
  );

  const programmeCount = structure.reduce((facultyTotal, faculty) => {
    const programmesInFaculty = faculty.departments?.reduce(
      (deptTotal, department) => deptTotal + (department.programmes?.length ?? 0),
      0
    );
    return facultyTotal + (programmesInFaculty ?? 0);
  }, 0);

  const hodPendingCount = structure.reduce(
    (total, faculty) =>
      total +
      (faculty.departments?.filter(
        (department) => !department.hod_id
      ).length ?? 0),
    0
  );

  const stats = [
    {
      label: "Faculties",
      value: facultyCount,
      description: "Total faculties in the university."
    },
    {
      label: "Departments",
      value: departmentCount,
      description: "Departments across all faculties."
    },
    {
      label: "Programmes",
      value: programmeCount,
      description: "Active programmes currently available."
    },
    {
      label: "HOD Assignments",
      value: hodPendingCount,
      description: "Departments awaiting HOD assignment."
    }
  ];

  return (

    <DashboardLayout
      title="Dean Dashboard"
      links={links}
    >

      <div className="space-y-8">

        <div className="bg-white p-8 rounded-3xl shadow-md">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold">
                Welcome back, Dean
              </h1>
              <p className="text-gray-500 mt-2 max-w-2xl">
                Review the academic structure, manage faculties, departments, and programmes, and assign HODs from one place.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dean/faculties"
                className="bg-black text-white px-5 py-3 rounded-2xl hover:bg-gray-900 transition"
              >
                View Faculties
              </Link>
              <Link
                to="/dean/assign-hod"
                className="bg-white border border-gray-200 text-gray-800 px-5 py-3 rounded-2xl hover:bg-gray-100 transition"
              >
                Assign HOD
              </Link>
            </div>
          </div>
        </div>

        {error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                {stat.label}
              </p>
              <p className="mt-4 text-4xl font-semibold">
                {loading ? "..." : stat.value}
              </p>
              <p className="text-gray-500 mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-md border border-gray-200">
            <h3 className="text-xl font-semibold mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link
                to="/dean/faculties"
                className="block w-full bg-black text-white px-4 py-3 rounded-2xl hover:bg-gray-900 transition"
              >
                Manage Faculties
              </Link>
              <Link
                to="/dean/departments"
                className="block w-full bg-gray-100 text-gray-900 px-4 py-3 rounded-2xl hover:bg-gray-200 transition"
              >
                Manage Departments
              </Link>
              <Link
                to="/dean/programmes"
                className="block w-full bg-gray-100 text-gray-900 px-4 py-3 rounded-2xl hover:bg-gray-200 transition"
              >
                Manage Programmes
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-semibold">
                Recent Updates
              </h3>
              <span className="text-sm text-gray-500">
                Today
              </span>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                <p className="font-semibold">New faculty created</p>
                <p className="text-gray-500 text-sm mt-1">Faculty of Engineering was added successfully.</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4 bg-gray-50">
                <p className="font-semibold">Department update pending</p>
                <p className="text-gray-500 text-sm mt-1">3 departments still need HOD assignment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </DashboardLayout>

  );
};

export default DeanDashboard;