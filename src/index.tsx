import React from "react";
import ReactDOM from "react-dom/client";
import WindowBar from "./windowBar";
import App from "./App";
import { ThemeProvider } from "./hooks/useTheme";
import "./index.scss";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <ThemeProvider>
      {window.isTauri && <WindowBar />}
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
