import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 via-indigo-200 to-pink-100 text-gray-800 px-6">
      <h1 className="text-7xl font-bold mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-center max-w-md mb-6 text-gray-600">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition duration-300"
      >
        Go Back Home
      </Link>

      {/* Optional: Add image or icon */}
      {/* <img
        src="https://illustrations.popsy.co/gray/web-search.svg"
        alt="Not found illustration"
        className="mt-10 w-full max-w-sm"
      /> */}
    </div>
  );
};

export default NotFound;
