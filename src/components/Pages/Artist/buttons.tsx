import React from "react";
import { MdPlayArrow } from "react-icons/md";
import RippleButton from "../../RippleButton";
import "./style.scss";

const Buttons: React.FC = () => {
  return (
    <div className="buttons-container">
      <RippleButton className="play">
        Play <MdPlayArrow />
      </RippleButton>
      <button className="follow">Follow</button>
    </div>
  );
};

export default Buttons;
