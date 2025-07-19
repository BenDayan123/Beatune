import React, { useContext, PropsWithChildren, useState } from "react";
import { INav } from "./nav";
import {
  MdCottage,
  MdHistoryToggleOff,
  MdFavorite,
  MdAccountCircle,
  MdQueueMusic,
} from "react-icons/md";

const navList: INav = [
  {
    items: [
      {
        title: "Home",
        path: "/app/home",
        icon: MdCottage,
      },
      // { title: "Browse", path: "search", icon: ManageSearchTwoTone },
      // { title: "Radio", path: "radio", icon: SettingsInputAntennaTwoTone },
    ],
  },
  {
    label: "Your Library",
    togglable: true,
    items: [
      {
        title: "Recently Played",
        path: "recn_plays",
        icon: MdHistoryToggleOff,
      },
      {
        title: "Favorite Songs",
        path: "/app/liked_tracks",
        icon: MdFavorite,
      },
      { title: "Artists", path: "artists", icon: MdAccountCircle },
      { title: "Playlists", path: "playlist", icon: MdQueueMusic },
    ],
  },
];

type ContextState = [INav];

const NavContext = React.createContext<ContextState>({} as ContextState);

export function useNav() {
  return useContext(NavContext);
}

export const NavProvider: React.FC<PropsWithChildren<any>> = ({ children }) => {
  const [nav] = useState(navList);

  return <NavContext.Provider value={[nav]}>{children}</NavContext.Provider>;
};
