import { useState } from "react";

interface VersionEntry {
  version: string;
  time: string;
  user: string;
  note: string;
  current?: boolean;
}

export function useVersionHistory(initial: VersionEntry[]) {
  const [versions] = useState(initial);

  return {
    versions,
    currentVersion: versions.find((v) => v.current),
  };
}
