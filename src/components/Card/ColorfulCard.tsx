import { useColor } from "../../hooks/useColor";
import { ImageShimmer } from "../Loading/shimmer/image";
import Buttons from "../Pages/Artist/buttons";
import { useTheme } from "../../hooks/useTheme";
import { useMemo } from "react";
import { getLightness } from "../../utils/general";
import VerifiedIcon from "../../assests/verified.svg";
import { Props } from "./card";
import "./style.scss";

export const ColorfulCard: React.FC<
  Omit<Props, "playIcon" | "description">
> = ({ imgUrl, title, is_verified, round = false, ...rest }) => {
  const { color } = useColor(imgUrl, 10);
  const { theme } = useTheme();
  const textColor = useMemo(
    () => (getLightness(color) > 125 ? "#000000" : "#ffffff"),
    [color]
  );

  return (
    <article
      {...rest}
      className="colorful_card"
      style={{ boxShadow: theme === "light" ? `0 6px 25px 2px ${color}` : "" }}
    >
      <div style={{ background: color }} className="color-bg"></div>
      <ImageShimmer className="profile" src={imgUrl} />
      <div className="left-data" style={{ color: textColor }}>
        <p className="type">Top Search</p>
        <div className="title-container">
          <h1 className="title">{title}</h1>
          {is_verified && (
            <img
              src={VerifiedIcon}
              alt="VerifiedIcon"
              className="verified-icon"
            />
          )}
        </div>
        <Buttons />
      </div>
    </article>
  );
};
