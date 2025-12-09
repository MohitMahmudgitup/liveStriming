// 404Page.tsx
import React from "react";

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white">
      <div className="text-center px-4">
        {/* Floating video icon */}
        <div className="text-6xl mb-6 animate-float">
          <i className="fas fa-video"></i>
        </div>
        {/* 404 text */}
        <h1 className="text-8xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-yellow-400 to-red-500 animate-pulse">
          404
        </h1>
        {/* Message */}
        <p className="text-xl mt-4 mb-8">
          Oops! Looks like this live stream isn’t available.
        </p>
        {/* Back home button */}
        <a
          href="/"
          className="inline-block px-6 py-3 bg-pink-500 rounded-full text-white font-semibold hover:bg-yellow-400 hover:text-gray-900 transition-colors duration-300"
        >
          Go Back Home
        </a>
      </div>

      {/* Tailwind custom animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
          .animate-pulse {
            animation: pulse 2s infinite;
          }
        `}
      </style>
      {/* Font Awesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
    </div>
  );
};

export default NotFoundPage;
