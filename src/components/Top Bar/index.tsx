import React from "react";
import AutoCompleteInput from "../Inputs/AutoComplete";
import UserProfile from "./profile";
import {
  MdArrowBack,
  MdArrowForward,
  MdFileDownload,
} from "react-icons/md";
import IconWrap from "../Icon";
import { useNavigate } from "react-router-dom";
import "./style.scss";

const TopBar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bar-container">
      <header className="top-bar">
        <div className="left-side">
          {window.__TAURI_METADATA__ && (
            <>
              <IconWrap icon={MdArrowBack} onClick={() => navigate(-1)} />
              <IconWrap icon={MdArrowForward} onClick={() => navigate(1)} />
            </>
          )}
          <AutoCompleteInput />
        </div>
        <div className="right-side">
          {!window.__TAURI_METADATA__ && (
            <a
              href="https://beatune-website.vercel.app/beatune_installer.msi"
              download
            >
              <button className="download-btn">
                <MdFileDownload /> Install App
              </button>
            </a>
          )}
          <UserProfile />
        </div>
      </header>
    </div>
  );
};

export default TopBar;
