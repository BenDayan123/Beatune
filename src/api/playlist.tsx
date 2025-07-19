import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { ISong, IPlaylist } from "../interfaces";
import axios from "axios";
import {
  useNotification,
  ACTIONS as NotificationActions,
} from "../hooks/useNotifications";
import { useAuth } from "../hooks/useAuth";

export const usePlaylist = () => {
  const queryClient = useQueryClient();
  const notificationDispatch = useNotification();
  const { user } = useAuth();

  const addTracks = useMutation({
    mutationFn: ({
      playlistID,
      tracks,
    }: {
      playlistID: string;
      tracks: string[];
    }) => {
      return axios.post(`/playlist/${playlistID}/tracks`, { tracks });
    },
    onSuccess: ({ data }, { playlistID }) => {
      notificationDispatch({
        type: NotificationActions.ADD_NOTIFICATION,
        payload: {
          type: "successful",
          title: "Song Added to the playlist!",
        },
      });
      queryClient.setQueryData(["playlist", playlistID], (old: any) => ({
        ...old,
        ...data,
      }));
    },
  });
  const removeTracks = useMutation({
    mutationFn: ({ playlistID, tracks }: any) => {
      return axios.delete(`/playlist/${playlistID}/tracks`, {
        data: { tracks },
      });
    },
    onSuccess: ({ data }, { playlistID }) => {
      queryClient.setQueryData(["playlist", playlistID], (old: any) => {
        old.songs = old.songs.filter((_: ISong, i: number) => {
          return data.deletedTracks.indexOf(i) === -1;
        });
        return old;
      });
    },
  });

  const deletePlaylist = useMutation({
    mutationFn: (playlistID: string) => {
      return axios.delete(`/user/playlist/${playlistID}`);
    },
    onSuccess: (_, playlistID) => {
      notificationDispatch({
        type: NotificationActions.ADD_NOTIFICATION,
        payload: {
          type: "successful",
          title: "Playlist deleted!",
        },
      });
      queryClient.setQueryData(["playlists", user?._id], (old: any) => {
        return old.filter((playlist: IPlaylist) => playlist._id !== playlistID);
      });
    },
  });

  return { removeTracks, addTracks, deletePlaylist };
};

export const usePlaylists = () => {
  const { user } = useAuth();
  return useQuery<IPlaylist[]>({
    queryKey: ["playlists", user?._id],
    queryFn: async () => {
      const { data } = await axios.get("/user/playlists");
      return data;
    },
  });
};
