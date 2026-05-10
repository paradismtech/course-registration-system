import { Navigate } from "react-router-dom";

const RoleRoute = ({
  children,
  allowedRole,
  user
}) => {

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/" />;
  }

  return children;
};

export default RoleRoute;