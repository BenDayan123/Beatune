import React, { useMemo } from "react";
import {
  MdPlayCircleFilled,
  MdPauseCircleFilled,
  MdSkipPrevious,
  MdSkipNext,
  MdLoop,
  MdShuffle,
} from "react-icons/md";
import IconContainer from "../Icon";
import { useMusicPlayer, ACTIONS } from "../../hooks/useMusicPlayer";

const Controls: React.FC = () => {
  const [musicPlayer, dispatch] = useMusicPlayer();
  const { is_playing, shuffle, loop } = musicPlayer;

  const PlayIcon = useMemo(() => {
    return !is_playing ? MdPlayCircleFilled : MdPauseCircleFilled;
  }, [is_playing]);

  return (
    <div className="controls">
      <IconContainer
        menu="Shuffle"
        className="shuffle"
        icon={MdShuffle}
        active={shuffle}
        onClick={() => dispatch({ type: ACTIONS.TOGGLE_SHUFFLE_QUERY })}
      />
      <IconContainer
        menu="Backward"
        className="backward"
        icon={MdSkipPrevious}
        onClick={() => dispatch({ type: ACTIONS.BACKWARD })}
      />
      <IconContainer
        menu={is_playing ? "Pause" : "Play"}
        className="play"
        size={45}
        icon={PlayIcon}
        onClick={() => dispatch({ type: ACTIONS.TOGGLE_PLAY })}
      />
      <IconContainer
        menu="Forward"
        className={"forward"}
        icon={MdSkipNext}
        onClick={() => dispatch({ type: ACTIONS.FORWARD })}
      />
      <IconContainer
        menu="Repeat"
        active={loop}
        className="repeat"
        icon={MdLoop}
        onClick={() => dispatch({ type: ACTIONS.TOGGLE_LOOP })}
      />
    </div>
  );
};

export default Controls;

// !can_play ? (
//   <PulseLoading
//     style={{ width: "40px", height: "40px", padding: "10px" }}
//   />
