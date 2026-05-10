import DashboardLayout
from "../../layouts/DashboardLayout";

const HodDashboard = () => {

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

  return (

    <DashboardLayout
      title="HOD Dashboard"
      links={links}
    >

      <div className="bg-white p-6 rounded-2xl shadow">

        <h3 className="text-2xl font-bold mb-4">
          Pending Registrations
        </h3>

        <p className="text-5xl font-bold">
          24
        </p>

      </div>

    </DashboardLayout>

  );
};

export default HodDashboard;