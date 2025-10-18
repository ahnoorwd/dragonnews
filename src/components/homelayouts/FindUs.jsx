import React from "react";
import { FaInstagram } from "react-icons/fa";
import { ImFacebook2 } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";

const FindUs = () => {
  return (
    <div>
      <h3 className="font-bold mb-4">Find-Us</h3>
      <div>
        <div className="join join-vertical w-full">
          <button className="btn join-item bg-gray-100 justify-start"><ImFacebook2  /> Facebook</button>
          <button className="btn join-item bg-gray-100 justify-start"> <IoLogoYoutube /> Youtube</button>
          <button className="btn join-item bg-gray-100 justify-start"><FaInstagram></FaInstagram>  Instragram</button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
