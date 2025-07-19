import React, { PropsWithChildren } from "react";
import classNames from "classnames";
import { IconType } from "react-icons/lib";
import "./style.scss";

interface Props
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  icon: IconType;
  active?: boolean;
  menu?: string;
  hover?: boolean;
  isDisable?: boolean;
  size?: number;
}

const IconContainer: React.FC<PropsWithChildren<Props>> = ({
  icon: Icon,
  active,
  menu,
  isDisable,
  size = 20,
  ...props
}) => {
  const { className, onClick, ...rest } = props;
  return (
    <div
      className={classNames(
        "icon--container",
        { active, disabled: isDisable },
        className
      )}
      onClick={(e) => {
        if (isDisable) return e.preventDefault();
        onClick && onClick(e);
      }}
      {...rest}
    >
      {menu && <label className="hover-menu">{menu}</label>}
      <Icon className="icon" size={size} />
    </div>
  );
};

export default IconContainer;
