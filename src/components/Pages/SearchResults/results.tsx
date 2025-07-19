import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { MdSearchOff } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { ACTIONS, useMusicPlayer } from "../../../hooks/useMusicPlayer";
import { IAlbum, IArtist, IPlaylist, ISong, IUser } from "../../../interfaces";
import { url } from "../../../utils/general";
import { Card, CardSlider } from "../../Card";
import { ContextMenuWrapper } from "../../ContextMenu";
import SpinnerLoading from "../../Loading/spinner";
import { TrackContextMenu } from "../Album/ContextMenu/track";
import ErrorPage from "../Error";
import { useId } from "react";

type SearchTypes = "users" | "playlists" | "artists" | "songs" | "albums";

const Results: any = () => {
  const [, dispatch] = useMusicPlayer();
  const { query, filter } = useParams();
  const nav = useNavigate();
  const id = useId();

  const { data, isLoading } = useInfiniteQuery<any>({
    queryKey: ["search", query, filter],
    enabled: !!query,
    getNextPageParam: (_, pages) => pages.length ?? undefined,
    initialPageParam: 0,
    queryFn: async ({ pageParam = 0 }) =>
      (
        await axios.get(`search/${query}`, {
          params: {
            cursor: pageParam,
            types: filter ?? "",
            limit: 10,
          },
        })
      ).data,
  });

  function renderCardsByType(type: SearchTypes, data: any[]) {
    switch (type) {
      case "artists":
        return data.map((artist: IArtist, i) => {
          const { profile, name, _id, is_verified } = artist;
          return (
            <Card
              imgUrl={profile}
              title={name}
              key={_id}
              is_verified={is_verified}
              round
              playIcon={false}
              coloful={i === 0 || query === name}
              onClick={() => nav(`/app/artist?id=${_id}`)}
            />
          );
        });
      case "songs":
        return data.map((song: ISong) => {
          const { artist, title, album, _id } = song;
          return (
            <ContextMenuWrapper
              key={_id}
              items={<TrackContextMenu track={song} />}
            >
              <Card
                imgUrl={album.small_image}
                title={title}
                description={"by " + artist.name}
                onClick={() => {
                  dispatch({
                    type: ACTIONS.UPDATE,
                    payload: {
                      query: [song],
                      index: 0,
                    },
                  });
                }}
              />
            </ContextMenuWrapper>
          );
        });
      case "users":
        return data.map((user: IUser) => {
          const { profile, username, _id } = user;
          return (
            <Card
              imgUrl={profile}
              title={username}
              key={_id}
              playIcon={false}
              round
            />
          );
        });
      case "playlists":
        return data.map((playlist: IPlaylist) => {
          const { name, description, image, _id } = playlist;
          return (
            <Card
              imgUrl={`${url}/media/${image}`}
              title={name}
              description={description}
              key={_id}
            />
          );
        });
      case "albums":
        return data.map((album: IAlbum) => {
          const { name, total_tracks, image, _id } = album;
          return (
            <Card
              imgUrl={image ?? ""}
              title={name}
              onClick={() => nav(`/app/album/${_id}`)}
              description={`${total_tracks} Tracks`}
              key={_id}
            />
          );
        });
      default:
        return [];
    }
  }
  if (isLoading) return <SpinnerLoading />;
  if (!data?.pages[0])
    return (
      <ErrorPage
        icon={MdSearchOff}
        title={`No results found for "${query}"`}
        body="Please make sure your words are spelled correctly or use less or different keywords."
      />
    );

  return data?.pages.map((page) =>
    Object.entries(page).map(([type, dataChunk]: any, i) => (
      <CardSlider title={type} key={`${id}-${i}`}>
        {renderCardsByType(type, dataChunk)}
      </CardSlider>
    ))
  );
};

export default Results;
