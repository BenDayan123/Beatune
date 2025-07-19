import { PropsWithChildren } from "react";
import { useDropDownMenu } from ".";
import { CSSTransition } from "react-transition-group";
import "./style.scss";

interface Props {
  menuName: string;
  index?: number;
}

export const DropDownMenu: React.FC<PropsWithChildren<Props>> = ({
  children,
  menuName,
  index,
}) => {
  const { activeMenu, calcHeight } = useDropDownMenu();

  return (
    <CSSTransition
      in={activeMenu === menuName}
      classNames={index === 0 ? "menu-primary" : "menu-secondary"}
      timeout={500}
      unmountOnExit
      onEnter={calcHeight}
    >
      <div className="menu">{children}</div>
    </CSSTransition>
  );
};
