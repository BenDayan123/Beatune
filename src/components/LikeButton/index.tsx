import React, { useEffect, useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import "./style.scss";
import { useFavoriteTracks } from "../../api/tracks";
import classNames from "classnames";

const particles = [
  "#7642F0",
  "#AFD27F",
  "#DE8F4F",
  "#D0516B",
  "#5686F2",
  "#D53EF3",
];

interface Props {
  track: string;
}

export const LikeButton: React.FC<Props> = ({ track }) => {
  const { isExist, add, remove, dataUpdatedAt } = useFavoriteTracks();
  const [isLiked, setIsLiked] = useState(() => isExist(track));
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setIsLiked(isExist(track));
  }, [track, dataUpdatedAt]);

  function toggleLike() {
    isLiked ? remove.mutate(track) : add.mutate(track);
    setAnimate(true);
    setIsLiked((like) => !like);
  }

  return (
    <div
      className={classNames("like-button", !isLiked && animate && "not-liked")}
      onAnimationEnd={() => setAnimate(false)}
      onClick={() => toggleLike()}
    >
      <div className="like-wrapper">
        <div className="heart-wrapper">
          {isLiked ? (
            <FaHeart size={20} fill="#EA442B" />
          ) : (
            <FaRegHeart size={20} fill="#ffffff" style={{ opacity: 0.6 }} />
          )}
        </div>
        {isLiked && animate && (
          <div
            className="particles"
            ref={(node) =>
              node?.style.setProperty(
                "--total-particles",
                String(particles.length)
              )
            }
          >
            {particles.map((particle, i) => (
              <div
                className="particle"
                onAnimationEnd={() => setAnimate(false)}
                ref={(node) => {
                  node?.style.setProperty("--i", String(i + 1));
                }}
                style={{
                  background: particle,
                }}
                key={particle + i}
              ></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
