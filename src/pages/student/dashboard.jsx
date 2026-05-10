import DashboardLayout
from "../../layouts/DashboardLayout";

const StudentDashboard = () => {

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

  return (

    <DashboardLayout
      title="Student Dashboard"
      links={links}
    >

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow">

          <h3 className="text-xl font-bold mb-2">
            Registered Courses
          </h3>

          <p className="text-3xl font-bold">
            8
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow">

          <h3 className="text-xl font-bold mb-2">
            Pending Approval
          </h3>

          <p className="text-3xl font-bold">
            2
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow">

          <h3 className="text-xl font-bold mb-2">
            Current Semester
          </h3>

          <p className="text-3xl font-bold">
            First
          </p>

        </div>

      </div>

    </DashboardLayout>

  );
};

export default StudentDashboard;