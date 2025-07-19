import React, { useRef } from "react";
import ColorfulBanner, { Shadow } from "../Banner";
import { useColor } from "../../hooks/useColor";
import TracksTable from "../Pages/../TracksTable";
import { MdSubscriptions } from "react-icons/md";
import SpinnerLoading from "../Loading/spinner";
import { secondsToISOFormet } from "../../utils/format";
import { TrackContextMenu } from "../Pages/Album/ContextMenu/track";
import { ImageShimmer } from "../Loading/shimmer/image";
import { Row } from "../Table";
import { ACTIONS, useMusicPlayer } from "../../hooks/useMusicPlayer";
import ErrorPage from "../Pages/Error";
import { useFavoriteTracks } from "../../api/tracks";
import Image from "../../assests/liked-songs.png";
import "./style.scss";
import { useAuth } from "../../hooks/useAuth";

const LikedPlaylistPage: React.FC = () => {
  const [musicPlayer, dispatch] = useMusicPlayer();
  const { user } = useAuth();
  const { currentTrack } = musicPlayer;
  const header = useRef<HTMLElement>(null);
  const { favoriteTracks, isLoading } = useFavoriteTracks();
  const { color } = useColor(Image, 10);

  if (isLoading || !favoriteTracks) return <SpinnerLoading />;

  return (
    <div className="playlist-page">
      <ColorfulBanner
        color={color}
        headerRef={header}
        visiblePrecent={100}
        info={{
          image: Image,
          type: "Playlist",
          title: "Favorite Tracks",
          description: `${user?.username} • ${favoriteTracks.length} tracks`,
        }}
      />
      <div className="bottom-data">
        <Shadow color={color} />
        {favoriteTracks.length === 0 ? (
          <ErrorPage
            icon={MdSubscriptions}
            title="Favorite Playlist is empty..."
            body="You need to like tracks for adding to this playlist"
          />
        ) : (
          <TracksTable>
            {favoriteTracks.map((track, index) => (
              <Row
                row={[
                  <div className="title">
                    <ImageShimmer src={track.album.small_image} />
                    <p>{track.title}</p>
                  </div>,
                  secondsToISOFormet(track.duration / 1000),
                ]}
                menu={<TrackContextMenu track={track} />}
                index={index + 1}
                isActive={track._id === currentTrack?._id}
                id={track._id}
                onClick={() =>
                  dispatch({
                    type: ACTIONS.UPDATE,
                    payload: {
                      query: favoriteTracks,
                      index: index,
                    },
                  })
                }
                key={track._id}
              />
            ))}
          </TracksTable>
        )}
      </div>
    </div>
  );
};

export default LikedPlaylistPage;
