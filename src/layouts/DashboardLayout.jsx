import { Link, useNavigate }
from "react-router-dom";
import { useState }
from "react";

import { useAuth }
from "../context/AuthContext";

const DashboardLayout = ({
  title,
  links,
  children
}) => {

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const handleLogout = () => {

    logout();

    navigate("/");
  };

  return (

    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className={`bg-black text-white transition-all duration-300 overflow-hidden ${sidebarOpen ? "w-64 p-6 opacity-100" : "w-0 p-0 opacity-0"}`}>

        <div className={sidebarOpen ? "block" : "hidden"}>
          <h1 className="text-2xl font-bold mb-10">
            UniPortal
          </h1>

          <nav className="flex flex-col gap-4">

            {
              links.map((link) => (

                <Link
                  key={link.path}
                  to={link.path}
                  className="hover:bg-gray-800 p-3 rounded-lg transition"
                >
                  {link.label}
                </Link>

              ))
            }

          </nav>
        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1">

        {/* TOPBAR */}
        <header className="bg-white shadow px-8 py-4 flex items-center justify-between gap-4">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="bg-gray-200 text-gray-800 p-3 rounded-lg hover:bg-gray-300 transition"
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              {sidebarOpen ? "✕" : "☰"}
            </button>

            <div>
              <h2 className="text-2xl font-bold">
                {title}
              </h2>

              <p className="text-gray-500">
                Welcome,
                {" "}
                {user?.role}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-red-600 transition"
          >
            Logout
          </button>

        </header>

        {/* CONTENT */}
        <div className="p-8">
          {children}
        </div>

      </main>

    </div>
  );
};

export default DashboardLayout;