import React, { PropsWithChildren, createContext, useState } from "react";
import { IDownload, IDownloadFunction, IDownloaderList } from "./types";
import axios from "axios";
import { generateUUID } from "../../utils/general";
import * as fs from "@tauri-apps/plugin-fs";
import { ISong } from "../../interfaces";
import { appCacheDir } from "@tauri-apps/api/path";

type Context = IDownloaderList;

const DownloaderContext = createContext<Context>({} as Context);

export function useDownloaderList() {
  return React.useContext(DownloaderContext);
}

export const useDownload = () => {
  const [downloadsList, setDownloadsList] = useDownloaderList();

  const download: IDownloadFunction = (track: ISong) => {
    const url = track.url;
    const key = generateUUID();

    setDownloadsList([
      ...downloadsList,
      { key, percentage: 0, isInProgress: true, name: "" },
    ]);
    axios
      .get(url, {
        responseType: "arraybuffer",
        onDownloadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / (progressEvent?.total || 1)
          );
          setDownloadsList((prev) =>
            prev.map((e) =>
              e.key === key
                ? { ...e, percentage: progress, name: track.title }
                : e
            )
          );
        },
      })
      .then(async (res) => {
        const localDir = await appCacheDir();
        const buffer = (await res.data) as ArrayBuffer;
        fs.writeBinaryFile(localDir + `\\${track._id}.file`, buffer);
        setDownloadsList((prev) => prev.filter((e) => e.key !== key));
      });
    return key;
  };

  return { download, setDownloadsList };
};

export const DownloaderProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const [downloadsList, setDownloadsList] = useState<IDownload[]>([]);

  return (
    <DownloaderContext.Provider value={[downloadsList, setDownloadsList]}>
      {children}
    </DownloaderContext.Provider>
  );
};
