import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6 text-center">
      
      {/* 404 Number */}
      <h1 className="text-7xl font-extrabold text-blue-600 mb-4">
        404
      </h1>

      {/* Title */}
      <h2 className="text-3xl font-semibold text-gray-800 mb-3">
        Page Not Found
      </h2>

      {/* Description */}
      <p className="text-gray-600 max-w-md mb-6">
        The page you are looking for does not exist or has been moved.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
      >
        Go Back Home
      </Link>

    </div>
  );
};

export default NotFound;
