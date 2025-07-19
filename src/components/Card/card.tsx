import { MdPlayCircleFilled } from "react-icons/md";
import { ImageShimmer } from "../Loading/shimmer/image";
import VerifiedIcon from "../../assests/verified.svg";
import { ColorfulCard } from ".";
import "./style.scss";

export interface Props
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  imgUrl: string;
  title: string;
  description?: string;
  round?: boolean;
  playIcon?: boolean;
  is_verified?: boolean;
}

export const Card: React.FC<Props & { coloful?: boolean }> = ({
  description,
  coloful,
  imgUrl,
  title,
  is_verified,
  round = false,
  playIcon = true,
  ...rest
}) => {
  const prop = { imgUrl, title, is_verified, round };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.which === 13) {
      e.currentTarget.click();
    }
  };
  if (coloful) return <ColorfulCard {...prop} {...rest} />;

  return (
    <article className="card" tabIndex={0} {...rest} onKeyDown={handleKeyDown}>
      <div className={"image " + (round ? "round" : "")}>
        <ImageShimmer src={imgUrl} />
        {playIcon && <MdPlayCircleFilled className="icon" />}
      </div>
      <div className="content">
        <div className="inline">
          <h1 id="title">{title}</h1>
          {is_verified && (
            <img src={VerifiedIcon} alt="verified" className="verified-icon" />
          )}
        </div>
        <p className="description">{description}</p>
      </div>
    </article>
  );
};
