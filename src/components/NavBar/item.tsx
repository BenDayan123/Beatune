import React, { useEffect, useRef } from "react";
import { NavLink, useMatch, useResolvedPath } from "react-router-dom";
import { RouteType } from "./";

interface Props {
  link: RouteType;
  setIndex: any;
  isDefault?: boolean;
}

const NavItem: React.FC<Props> = ({ link, setIndex, isDefault = false }) => {
  const ref = useRef<any>();
  const url = useResolvedPath(link.path).pathname;
  const match = useMatch({
    path: url,
  });

  useEffect(() => {
    if (isDefault) {
      setIndex(ref.current);
    }
  }, [isDefault]);

  useEffect(() => {
    Boolean(match) && setIndex(ref.current);
  }, [match]);

  return (
    <NavLink
      ref={ref}
      end
      to={link.path + window.location.search}
      className={({ isActive }) => "link" + (isActive ? " active" : "")}
    >
      {link.text}
    </NavLink>
  );
};

export default NavItem;
