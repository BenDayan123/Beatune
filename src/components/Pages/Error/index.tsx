import React from "react";
import { IconType } from "react-icons/lib";
import NotFound from "../../../assests/notFound.png";
import NotFoundDark from "../../../assests/notFoundDark.png";
import { useTheme } from "../../../hooks/useTheme";
import "./style.scss";

interface Props {
  title: string;
  body: string;
  icon?: IconType;
}

const ErrorPage: React.FC<Props> = ({ body, title }) => {
  const { isDark } = useTheme();
  return (
    <div className="error-page">
      <div className="icon-container">
        <img
          src={isDark ? NotFoundDark : NotFound}
          alt="Not found"
          className="not_found"
        />
      </div>
      <h1 id="title">{title}</h1>
      <p className="text">{body}</p>
    </div>
  );
};

export default ErrorPage;
