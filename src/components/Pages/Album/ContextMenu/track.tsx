import React, { useEffect, useState } from "react";
import { MenuItem, MenuDivider, SubMenu } from "../../../ContextMenu";
import { MdPlaylistAdd, MdCopyAll, MdAdd } from "react-icons/md";
import { usePlaylist, usePlaylists } from "../../../../api/playlist";
import { ACTIONS, useMusicPlayer } from "../../../../hooks/useMusicPlayer";
import { ISong } from "../../../../interfaces";
import { useNavigate } from "react-router-dom";
import { IoIosHeart, IoIosHeartDislike } from "react-icons/io";
import { HiMiniQueueList } from "react-icons/hi2";
import { useFavoriteTracks } from "../../../../api/tracks";
// import { useDownload } from "../../../../hooks/useDownloader";

interface Props {
  track: ISong;
}

export const TrackContextMenu: React.FC<Props> = ({ track }) => {
  const { addTracks } = usePlaylist();
  const { data: playlists } = usePlaylists();
  // const { download } = useDownload();
  const nav = useNavigate();
  const [, dispatch] = useMusicPlayer();
  const { isExist, remove, add, dataUpdatedAt } = useFavoriteTracks();
  const [isLiked, setIsLiked] = useState(() => isExist(track._id));

  useEffect(() => {
    setIsLiked(isExist(track._id));
  }, [track, dataUpdatedAt]);

  return (
    <>
      <MenuItem
        onClick={() =>
          dispatch({
            type: ACTIONS.ADD_NEXT,
            payload: { track },
          })
        }
      >
        <HiMiniQueueList /> Add First
      </MenuItem>
      <MenuItem
        onClick={() =>
          dispatch({
            type: ACTIONS.ADD_TO_END,
            payload: { track },
          })
        }
      >
        <HiMiniQueueList style={{ rotate: "180deg" }} /> Add Last
      </MenuItem>

      <SubMenu
        label={
          <>
            <MdPlaylistAdd />
            Add To playlist
          </>
        }
      >
        <MenuItem onClick={() => nav("/app/playlist")}>
          <MdAdd />
          Create Playlist
        </MenuItem>
        {playlists?.map((playlist, i) => (
          <MenuItem
            key={i}
            onClick={() =>
              addTracks.mutate({
                tracks: [track._id],
                playlistID: playlist._id,
              })
            }
          >
            <img src={playlist.image} />
            {playlist.name}
          </MenuItem>
        ))}
      </SubMenu>
      <MenuItem
        onClick={() => {
          isLiked ? remove.mutate(track._id) : add.mutate(track._id);
          setIsLiked((like) => !like);
        }}
      >
        {isLiked ? <IoIosHeartDislike /> : <IoIosHeart />}
        {isLiked ? "Remove from favorite" : "Add to favorite"}
      </MenuItem>
      <MenuDivider />
      <MenuItem onClick={() => navigator.clipboard.writeText(track._id)}>
        <MdCopyAll /> Copy ID
      </MenuItem>
      {/* {window.__TAURI_METADATA__ && (
        <MenuItem
          onClick={() => {
            download(track);
          }}
        >
          <MdDownload /> Download
        </MenuItem>
      )} */}
    </>
  );
};
