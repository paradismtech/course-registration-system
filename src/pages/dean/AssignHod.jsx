import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  assignHOD,
  getDepartments,
  getHods
} from "../../services/dean.service";

const AssignHOD = () => {
  const [departments, setDepartments] = useState([]);
  const [hods, setHods] = useState([]);
  const [departmentId, setDepartmentId] = useState("");
  const [hodId, setHodId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  useEffect(() => {
    const loadData = async () => {
      try {
        const [departmentsData, hodsData] = await Promise.all([
          getDepartments(),
          getHods()
        ]);

        setDepartments(departmentsData || []);
        setHods(hodsData || []);
      } catch (err) {
        console.log(err);
      }
    };

    loadData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!departmentId || !hodId) {
      setMessage("Please select both a department and an HOD.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await assignHOD({
        department_id: departmentId,
        hod_user_id: hodId
      });

      setMessage("HOD assigned successfully.");
    } catch (err) {
      console.log(err);
      setMessage("Unable to assign HOD. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Assign HOD" links={links}>
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Assign Head of Department</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="border p-3 rounded w-full"
            >
              <option value="">Select Department</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              HOD
            </label>
            <select
              value={hodId}
              onChange={(e) => setHodId(e.target.value)}
              className="border p-3 rounded w-full"
            >
              <option value="">Select HOD</option>
              {hods.map((hod) => {
                const user = hod.users || hod.user || {};
                return (
                  <option
                    key={hod.id ?? user.id}
                    value={user.id}
                  >
                    {user.full_name || user.name || `HOD ${hod.id}`}
                  </option>
                );
              })}
            </select>
          </div>

          {message && (
            <p className="text-sm text-red-600">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
          >
            {loading ? "Assigning..." : "Assign HOD"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AssignHOD;
