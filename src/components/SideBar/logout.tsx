import React from "react";
import { MdLogout } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Logout: React.FC = () => {
  const nav = useNavigate();
  return (
    <div className="logout-container" onClick={() => nav("/login")}>
      <MdLogout className="icon" />
      <p id="title">Log Out</p>
    </div>
  );
};

export default Logout;
