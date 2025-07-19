import { PropsWithChildren } from "react";
import { IconType } from "react-icons/lib";
import { useDropDownMenu } from ".";
import { MdArrowForward } from "react-icons/md";
import "./style.scss";
import classNames from "classnames";

interface Props
  extends React.DetailedHTMLProps<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    HTMLAnchorElement
  > {
  goToMenu?: string;
  leftIcon?: IconType;
  showRightIcon?: boolean;
  active?: boolean;
  //   rightIcon?: IconType;
}

export const DropDownItem: React.FC<PropsWithChildren<Props>> = ({
  children,
  goToMenu,
  leftIcon: LeftIcon,
  className,
  onClick,
  active,
  showRightIcon = true,
  //   rightIcon: RightIcon,
}) => {
  const { setActiveMenu, toggleOpen } = useDropDownMenu();
  return (
    <a
      className={classNames("menu-item", active && "active", className)}
      onClick={(e) => {
        onClick && onClick(e);
        goToMenu ? setActiveMenu(goToMenu) : toggleOpen && toggleOpen(false);
      }}
    >
      {LeftIcon && (
        <span className="left-icon">
          <LeftIcon className="icon" />
        </span>
      )}
      {children}
      {goToMenu && showRightIcon && (
        <span className="right-icon">
          <MdArrowForward className="icon" />
        </span>
      )}
    </a>
  );
};
