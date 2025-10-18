import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-4">
      <img src={logo} alt="" />
      <p className="text-gray-400">Journalism Without Fear And Favor </p>
      <p>
        {format(new Date(), "EEEE, ")}
        <span className="text-gray-300 font-semibold">
          {format(new Date(), "MM MMMM yyyy")}
        </span>
      </p>
    </div>
  );
};

export default Header;
