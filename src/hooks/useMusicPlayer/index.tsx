import React, { createContext, useReducer, PropsWithChildren } from "react";
import { reducer as PlayerReducer, Action, ACTIONS } from "./reducer";
import { ISong } from "../../interfaces";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useLocalStorage } from "usehooks-ts";

export interface IMusicPlayer {
  query: ISong[];
  index: number;
  seed: number[];
  currentTrack?: ISong;
  shuffle: boolean;
  is_playing: boolean;
  audio: React.RefObject<HTMLAudioElement>;
  volume: number;
  loop: boolean;
  loading: boolean;
  is_waiting: boolean;
  is_mute: boolean;
  can_play: boolean;
  playback: {
    duration: number;
    currentTime: number;
  };
  recentlyPlayed: string[];
  addRecentTrack: (track: string) => void;
}

type Prop = [IMusicPlayer, React.Dispatch<Action>];
export const MusicPlayerContext = createContext<Prop>({} as Prop);

export function useMusicPlayer() {
  return React.useContext(MusicPlayerContext);
}

export const MusicPlayerProvider: React.FC<PropsWithChildren<any>> = ({
  children,
}) => {
  const [recentlyPlayed, setRecentPlayed] = useLocalStorage<string[]>(
    "recently_played",
    []
  );
  function addRecentTrack(trackID: string) {
    setRecentPlayed((prev) => {
      recentlyPlayed.length === 6 && prev.splice(-1);
      const filtered = prev.filter((id) => id !== trackID);
      return [trackID, ...filtered];
    });
  }

  const [musicPlayer, dispatch] = useReducer(PlayerReducer, {
    query: [],
    seed: [],
    index: -1,
    volume: 20,
    audio: {} as React.RefObject<HTMLAudioElement>,
    is_playing: false,
    loading: false,
    shuffle: false,
    is_mute: false,
    is_waiting: false,
    loop: false,
    can_play: false,
    playback: {
      duration: 0,
      currentTime: 0,
    },
    addRecentTrack,
    recentlyPlayed,
  });
  const playedTrackID = musicPlayer.query[musicPlayer.index]?._id || null;

  const { data: currentTrack } = useQuery({
    queryKey: ["track", playedTrackID],
    queryFn: () =>
      axios.get<ISong>(`/song/${playedTrackID}`).then((res) => res.data),
    enabled: !!playedTrackID,
  });

  return (
    <MusicPlayerContext.Provider
      value={[
        { ...musicPlayer, currentTrack, recentlyPlayed, addRecentTrack },
        dispatch,
      ]}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
};

export { ACTIONS };
