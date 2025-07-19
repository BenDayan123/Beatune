import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  useNotification,
  ACTIONS as NotificationActions,
} from "../hooks/useNotifications";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";
import { ISong } from "../interfaces";

export const useFavoriteTracks = () => {
  const queryClient = useQueryClient();
  const notificationDispatch = useNotification();
  const { user } = useAuth();
  const key = ["favorite_tracks", user!._id];
  const { data: favoriteTracks, ...rest } = useQuery({
    queryKey: key,
    queryFn: async () =>
      (await axios.get<ISong[]>("/user/favorite-songs")).data,
    initialData: [],
  });

  function isExist(trackID: string) {
    return Boolean(favoriteTracks.find((track) => track._id === trackID));
  }

  const add = useMutation({
    mutationFn: async (id: string) =>
      (await axios.post<ISong>(`/user/favorite-songs/${id}`)).data,
    onSuccess: (track) => {
      queryClient.setQueryData<ISong[]>(key, (old) =>
        old ? [...old, track] : []
      );
      setTimeout(() => {
        notificationDispatch({
          type: NotificationActions.ADD_NOTIFICATION,
          payload: {
            type: "successful",
            title: `"${track.title}" added to favorites!`,
          },
        });
      }, 700);
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) =>
      (await axios.delete<string>(`/user/favorite-songs/${id}`)).data,
    onSuccess: (trackID) => {
      queryClient.setQueryData<ISong[]>(key, (old) =>
        old ? old.filter((track) => track._id !== trackID) : []
      );
      setTimeout(() => {
        notificationDispatch({
          type: NotificationActions.ADD_NOTIFICATION,
          payload: {
            type: "successful",
            title: `Track removed from favorites!`,
          },
        });
      }, 700);
    },
  });

  return { add, remove, favoriteTracks, isExist, ...rest };
};
