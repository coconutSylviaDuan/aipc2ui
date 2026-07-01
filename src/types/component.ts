// Component / template types
export interface Template {
  name: string;
  version: string;
  active?: boolean;
}

export interface Pane {
  name: string;
  icon?: string;
}

export interface VersionItem {
  version: string;
  time: string;
  user: string;
  note: string;
  current?: boolean;
}
