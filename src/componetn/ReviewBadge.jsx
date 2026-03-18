import React from "react";

const ReviewBadge = () => {
  const avatars = [
    "https://randomuser.me/api/portraits/women/68.jpg",
    "https://randomuser.me/api/portraits/men/45.jpg",
    "https://randomuser.me/api/portraits/women/12.jpg",
    "https://randomuser.me/api/portraits/men/23.jpg",
    "https://randomuser.me/api/portraits/men/56.jpg",
  ];

  return (
    <div className="flex items-center justify-center space-x-4 bg-gray-800 px-4 py-2 rounded-full shadow-lg w-max mx-auto mb-6">
      {/* Avatars */}
      <div className="flex -space-x-3">
        {avatars.map((avatar, idx) => (
          <img
            key={idx}
            src={avatar}
            alt="avatar"
            className="w-10 h-10 rounded-full border-2 border-gray-800"
          />
        ))}
      </div>

      {/* Stars + Tracking */}
      <div className="flex flex-col text-left">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.946c.3.921-.755 1.688-1.54 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.784.57-1.838-.197-1.539-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.034 9.373c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.287-3.946z" />
            </svg>
          ))}
        </div>
        <span className="text-white font-semibold text-sm md:text-base">500+ Tracking</span>
      </div>
    </div>
  );
};

export default ReviewBadge;
