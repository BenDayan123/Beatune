import { useId, useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { ACTIONS, useMusicPlayer } from "../../../hooks/useMusicPlayer";
import axios from "axios";
import { ISong } from "../../../interfaces";
import { CardSlider, Card } from "../../Card";
import { TrackContextMenu } from "../Album/ContextMenu/track";
import { ContextMenuWrapper } from "../../ContextMenu";
import "./style.scss";

const HomePage: React.FC = () => {
  const [{ recentlyPlayed }, dispatch] = useMusicPlayer();
  const sliderID = useId();
  const greetingText = useMemo(() => {
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 12) return "Good Morning ☀️";
    if (hours >= 12 && hours < 17) return "Good Afternoon ⛅";
    if (hours >= 17 && hours < 21) return "Good Evening 🌆";
    return "Good Night 🌑";
  }, []);

  const recentTracks = useQueries({
    queries: recentlyPlayed.map((id) => ({
      queryKey: ["track", id],
      queryFn: () => axios.get<ISong>(`/song/${id}`).then((res) => res.data),
      enabled: !!id,
    })),
  });

  return (
    <div className="home-page">
      <h1 id="title">{greetingText}</h1>
      <CardSlider title="Recently Played" key={sliderID}>
        {recentTracks.map(({ data: track }) =>
          track ? (
            <ContextMenuWrapper
              key={track._id}
              items={<TrackContextMenu track={track} />}
            >
              <Card
                imgUrl={track?.album.small_image}
                title={track?.title}
                description={"by " + track.artist?.name}
                key={"card-" + track._id}
                onClick={() => {
                  dispatch({
                    type: ACTIONS.UPDATE,
                    payload: {
                      query: [track],
                      index: 0,
                    },
                  });
                }}
              />
            </ContextMenuWrapper>
          ) : null
        )}
      </CardSlider>
    </div>
  );
};

export default HomePage;
