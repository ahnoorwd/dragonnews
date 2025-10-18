import React from "react";
import Marquee from "react-fast-marquee";

const Marque = () => {
  return (
    <div className="bg-gray-100 border-y border-gray-300">
      <div className="container mx-auto flex items-center">
        {/* Left Badge */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-500 px-6 py-3 text-white font-semibold text-sm tracking-wide uppercase rounded-r-md shadow-md">
          Latest News
        </div>

        {/* Marquee Section */}
        <Marquee
          className="flex gap-10 text-gray-800 text-base font-medium"
          speed={60}
          pauseOnHover={true}
          gradient={true}
          gradientColor={[245, 245, 245]} // matches gray-100 background
        >
          <p className="px-10">
            🚀 New product launch this week! Don’t miss out on our latest update.
          </p>
          <p className="px-10">
            🎉 Special discount for early users — limited time offer!
          </p>
          <p className="px-10">
            💡 Read our latest blog post on building scalable web apps.
          </p>
          <p className="px-10">
            🔒 Improved security patch has been released for all users.
          </p>
        </Marquee>
      </div>
    </div>
  );
};

export default Marque;
