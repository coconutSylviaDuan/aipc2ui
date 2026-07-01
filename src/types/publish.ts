// Publish management types
export interface ComponentItem {
  name: string;
  status: string;
  active: boolean;
  calls: number;
}

export interface VersionRecord {
  ver: string;
  time: string;
  user: string;
  status: string;
  calls: number;
  note: string;
  current: boolean;
}

export interface PushTask {
  name: string;
  targetCount: number;
  version: string;
  status: string;
}

export interface ChartDataPoint {
  day: string;
  value: number;
}
