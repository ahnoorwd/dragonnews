import React from "react";
import userpng from "../assets/user.png";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center">
      <div> </div>
      <div className="flex gap-4">
        <NavLink
          className={({ isActive }) =>
            isActive ? "nav-link-active" : "nav-link"
          }
          to={`/`}
        >
          Home
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive ? "nav-link-active" : "nav-link"
          }
          to={`/about`}
        >
          About
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive ? "nav-link-active" : "nav-link"
          }
          to={`/carrer`}
        >
          Carrer
        </NavLink>
      </div>
      <div className="flex  gap-5">
        <img src={userpng} alt="" />
        <button className="btn btn-primary p-4">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
