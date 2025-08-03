import React from "react";
import { MdClose } from "react-icons/md";
import { getCurrentWebviewWindow } from "@tauri-apps/api/webviewWindow";
import { useTheme } from "../hooks/useTheme";
import "./index.scss";

const appWindow = window.isTauri ? getCurrentWebviewWindow() : null;

const themes = {
  light: {
    bg: "#f1f1f1",
  },
  dark: {
    bg: "#161616",
  },
};

const WindowBar: React.FC = () => {
  const { theme } = useTheme();
  if (!appWindow) return null;

  return (
    <div
      data-tauri-drag-region
      className="window-bar"
      style={{ background: themes[theme]?.bg }}
    >
      <h5
        data-tauri-drag-region
        id="href"
        style={{ color: themes[theme === "dark" ? "light" : "dark"].bg }}
      >
        Beatune 2.0
      </h5>
      <div
        className="button minimize"
        onClick={() => appWindow.minimize()}
      ></div>
      <div
        className="button toggleMaximize"
        onClick={() => appWindow.toggleMaximize()}
      ></div>
      <div className="button close" onClick={() => appWindow.close()}>
        <MdClose />
      </div>
    </div>
  );
};

export default WindowBar;
