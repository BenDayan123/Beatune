import React, { PropsWithChildren, useEffect, useRef, useState } from "react";
export { DropDownItem } from "./item";
export { DropDownMenu } from "./menu";
import "./style.scss";

type Context = {
  activeMenu: string;
  setActiveMenu: React.Dispatch<React.SetStateAction<string>>;
  calcHeight: (el: any) => void;
  toggleOpen?: (open: boolean) => void;
};

const DropDownContext = React.createContext<Context>({} as Context);

export function useDropDownMenu() {
  return React.useContext(DropDownContext);
}

interface Props {
  initialMenu?: string;
  isOpen?: boolean;
  toggleOpen?: (open: boolean) => void;
}

export const DropDown: React.FC<PropsWithChildren<Props>> = ({
  children,
  isOpen,
  toggleOpen,
  initialMenu = "main",
}) => {
  const [activeMenu, setActiveMenu] = useState(initialMenu);
  const [menuHeight, setMenuHeight] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    !isOpen && setActiveMenu(initialMenu);
  }, [isOpen]);

  useEffect(() => {
    if (dropdownRef.current?.firstChild)
      setMenuHeight(
        (dropdownRef?.current.firstChild as HTMLElement).offsetHeight
      );
  }, [dropdownRef.current?.firstChild]);

  function calcHeight(el: any) {
    setMenuHeight(el.offsetHeight);
  }

  if (!isOpen) return <></>;
  return (
    <DropDownContext.Provider
      value={{ activeMenu, setActiveMenu, calcHeight, toggleOpen }}
    >
      <div
        className="dropdown"
        ref={dropdownRef}
        style={{ height: menuHeight ?? "auto" }}
      >
        {/* {children} */}
        {React.Children.map(children, (child, index) => {
          if (React.isValidElement(child))
            return React.cloneElement<any>(child, { index });
          return child;
        })}
      </div>
    </DropDownContext.Provider>
  );
};
