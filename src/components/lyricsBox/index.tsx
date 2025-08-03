import React, { useMemo, useState } from "react";
import { useColor } from "../../hooks/useColor";
import { useMusicPlayer } from "../../hooks/useMusicPlayer";
import { ImageShimmer } from "../Loading/shimmer/image";
import SpinnerLoading from "../Loading/spinner";
import { getLightness } from "../../utils/general";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import classNames from "classnames";
import { getCurrentWindow } from "@tauri-apps/api/window";
import "./style.scss";

// interface Props {
//   lyrics: string;
//   image?: string;
// }

const LyricsBox: React.FC = () => {
  const [musicPlayer] = useMusicPlayer();
  const { currentTrack } = musicPlayer;
  const { lyrics, album, title } = currentTrack ?? {};
  const [fullscreen, setFullscreen] = useState<boolean>(false);

  const [, ...lines] = useMemo(
    () =>
      lyrics ? lyrics.split("\n") : ["", "This song is an instrumental ♬"],
    [lyrics]
  );
  const { color, isLoading } = useColor(album?.image ?? undefined);
  const textColor = useMemo(
    () => (getLightness(color) > 125 ? "#000000" : "#ffffff"),
    [color]
  );

  function toggleFullScreen() {
    setFullscreen((f) => {
      const toggle = !f;
      window.isTauri && getCurrentWindow().setFullscreen(toggle);
      return toggle;
    });
  }

  function isVerse(line: string): boolean {
    return line.indexOf("[") === 0 && line.lastIndexOf("]") === line.length - 1;
  }
  return (
    <section
      className={classNames("lyrics-container", fullscreen && "fullscreen")}
      style={{ background: color }}
    >
      {isLoading || !currentTrack ? (
        <SpinnerLoading />
      ) : (
        <>
          <span className="fullscreen-icon" onClick={() => toggleFullScreen()}>
            {fullscreen ? (
              <MdFullscreenExit style={{ fill: textColor }} size={35} />
            ) : (
              <MdFullscreen style={{ fill: textColor }} size={35} />
            )}
          </span>
          <div className="image-container">
            <ImageShimmer src={album?.image} className="undragable" />
            <p id="title" className="undragable">
              {title}
            </p>
          </div>
          <div className="lyrics">
            {lines.map((line, i) => {
              return (
                <label
                  key={i}
                  className={`${!line ? "end" : "line"} ${
                    isVerse(line) ? "verse-title" : ""
                  }`}
                  style={{
                    color: textColor,
                  }}
                >
                  {line}
                </label>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

export default LyricsBox;
