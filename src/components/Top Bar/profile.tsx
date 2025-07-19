import React, { useState } from "react";
// import { useAuth } from "../../hooks/useAuth";
// import Backdrop from "../Backdrop";
// import { Link } from "react-router-dom";
import { DropDown, DropDownItem, DropDownMenu } from "../Dropdown";
import {
  MdSettings,
  MdArrowBack,
  MdDarkMode,
  MdMeetingRoom,
  MdQuiz,
} from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { useAuth } from "../../hooks/useAuth";

const UserProfile: React.FC = () => {
  const { user } = useAuth();
  const { setTheme, isDark } = useTheme();
  const [isOpen, setOpen] = useState(false);
  const nav = useNavigate();
  const location = useLocation();

  return (
    <>
      <div className="profile-container" onClick={() => setOpen(!isOpen)}>
        <div
          className="inner"
          style={{
            backgroundImage: `url(${user?.profile})`,
          }}
        ></div>
      </div>
      <DropDown isOpen={isOpen} toggleOpen={setOpen}>
        <DropDownMenu menuName="main">
          <div className="profile-item">
            <img src={user?.profile} className="profile" alt="profile" />
            <div className="user-data">
              <h1 className="username">{user?.username}</h1>
              <p className="email">{user?.email}</p>
            </div>
          </div>
          <DropDownItem
            leftIcon={MdSettings}
            onClick={() =>
              nav("settings", { state: { path: location.pathname } })
            }
          >
            Settings
          </DropDownItem>
          <DropDownItem leftIcon={MdDarkMode} goToMenu="theme">
            Theme
          </DropDownItem>
          <DropDownItem leftIcon={MdQuiz}>Help</DropDownItem>
          <DropDownItem
            leftIcon={MdMeetingRoom}
            className="danger"
            onClick={() => nav("/login")}
          >
            Logout
          </DropDownItem>
        </DropDownMenu>
        <DropDownMenu menuName="theme">
          <DropDownItem
            goToMenu="main"
            leftIcon={MdArrowBack}
            showRightIcon={false}
          >
            Theme
          </DropDownItem>
          <DropDownItem onClick={() => setTheme("light")} active={!isDark}>
            Light
          </DropDownItem>
          <DropDownItem onClick={() => setTheme("dark")} active={isDark}>
            Dark
          </DropDownItem>
          <DropDownItem>System OS</DropDownItem>
        </DropDownMenu>
      </DropDown>
    </>
  );
};

export default UserProfile;
