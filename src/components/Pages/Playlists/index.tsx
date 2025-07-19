import React, { useState } from "react";
import ActionCard from "../../ActionCard";
import { MdAdd, MdDelete } from "react-icons/md";
import Backdrop from "../../Backdrop";
import PlaylistForm from "./form";
import { ContextMenuWrapper, MenuItem } from "../../ContextMenu";
import { useNavigate } from "react-router-dom";
import { Card, CardSlider } from "../../Card";
import { usePlaylist, usePlaylists } from "../../../api/playlist";
import "./style.scss";

const PlaylistsPage: React.FC = () => {
  const [isOpen, setOpen] = useState(false);
  const navigate = useNavigate();
  const { deletePlaylist } = usePlaylist();
  const { isLoading, data: playlists } = usePlaylists();

  return (
    <div style={{ padding: "1em" }}>
      <CardSlider>
        <ActionCard
          title="Create a New Playlist"
          icon={MdAdd}
          onClick={() => setOpen(!isOpen)}
        />
        {!isLoading &&
          playlists?.map((playlist, i) => {
            return (
              <ContextMenuWrapper
                key={i}
                items={
                  <>
                    <MenuItem
                      className="delete-action"
                      onClick={() => deletePlaylist.mutate(playlist._id)}
                    >
                      <MdDelete /> Remove "{playlist.name}"
                    </MenuItem>
                  </>
                }
              >
                <Card
                  imgUrl={playlist.image ?? ""}
                  title={playlist.name}
                  description={playlist.description}
                  onClick={() => navigate(`/app/playlist/${playlist._id}`)}
                />
              </ContextMenuWrapper>
            );
          })}
        <Backdrop state={[isOpen, setOpen]}>
          <PlaylistForm />
        </Backdrop>
      </CardSlider>
    </div>
  );
};

export default PlaylistsPage;
