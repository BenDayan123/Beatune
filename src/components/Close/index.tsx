import React from "react";
import "./style.scss";
import { MdClose } from "react-icons/md";

interface Props
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {}

export const CloseButton: React.FC<Props> = (props) => {
  return (
    <button {...props} className="close-button">
      <MdClose />
    </button>
  );
};
