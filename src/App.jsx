import { BrowserRouter, Routes, Route} from "react-router-dom";
import Login from "./pages/auth/Login";
import StudentDashboard from "./pages/student/dashboard";
import HodDashboard from "./pages/hod/dashboard";
import DeanDashboard from "./pages/dean/dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import CourseRegistration from "./pages/student/registration";
import ManageCourses from "./pages/hod/Courses";
import RegistrationsPage from "./pages/hod/Registrations";
import MyRegistrations from "./pages/student/MyRegistrations";
import DeanManagement from "./pages/dean/Management";
import AssignHOD from "./pages/dean/AssignHOD";
import RoleRoute from "./routes/RoleRoute";
import { useAuth } from "./context/AuthContext";
import Welcome from "./pages/auth/Welcome";

function App() {

  const { user } = useAuth();

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Welcome />}
        />
        <Route
          path="/login"
          element={<Login />}
        />

        {/* STUDENT */}
        <Route
          path="/student"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="STUDENT"
                user={user}
              >
                <StudentDashboard />
              </RoleRoute>

            </ProtectedRoute>
          }
          
        />
        <Route
          path="/student/register"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="STUDENT"
                user={user}
              >
                <CourseRegistration />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
        <Route
          path="/student/courses"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="STUDENT"
                user={user}
              >
                <MyRegistrations />
              </RoleRoute>

            </ProtectedRoute>
          }
        />

        {/* HOD */}
        <Route
          path="/hod"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="HOD"
                user={user}
              >
                <HodDashboard />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
        <Route
          path="/hod/registrations"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="HOD"
                user={user}
              >
                <RegistrationsPage />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
        <Route
          path="/hod/courses"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="HOD"
                user={user}
              >
                <ManageCourses />
              </RoleRoute>

            </ProtectedRoute>
          }
        />

        {/* DEAN */}
        <Route
          path="/dean"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="DEAN"
                user={user}
              >
                <DeanDashboard />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
        <Route
          path="/dean/manage"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="DEAN"
                user={user}
              >
                <DeanManagement />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
        <Route
          path="/dean/assign-hod"
          element={
            <ProtectedRoute>

              <RoleRoute
                allowedRole="DEAN"
                user={user}
              >
                <AssignHOD />
              </RoleRoute>

            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;