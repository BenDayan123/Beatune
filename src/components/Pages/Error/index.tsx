import React from "react";
import { IconType } from "react-icons/lib";
import "./style.scss";

interface Props {
  title: string;
  body: string;
  icon?: IconType;
}

const ErrorPage: React.FC<Props> = ({ body, title, icon: Icon }) => {
  return (
    <div className="error-page">
      {Icon && (
        <div className="icon-container">
          <Icon className="icon" />
        </div>
      )}
      <h1 id="title">{title}</h1>
      <p className="text">{body}</p>
    </div>
  );
};

export default ErrorPage;
