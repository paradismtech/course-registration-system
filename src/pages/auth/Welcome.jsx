import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-center mb-8">
        Welcome to the Course Registration System
      </h1>
      <Link to="/login" className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800">
        Go to Login
      </Link>
    </div>
  );
};

export default Welcome;