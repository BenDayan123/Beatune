import { motion } from "framer-motion";
import React from "react";
import "./style.scss";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  isOn: boolean;
}

const Switch: React.FC<Props> = ({ isOn, ...props }) => {
  return (
    <div className={`switch ${isOn ? "on" : "off"}`} tabIndex={0} {...props}>
      <motion.div
        layout
        // transition={spring}
        className="thumb"
        // whileHover={{ filter: " brightness(95%)" }}
      />
    </div>
  );
};

export default Switch;
