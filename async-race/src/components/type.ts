export type Route = {
  path: string;
  component: HTMLElement;
};

export interface CarInfo {
  name: string;
  color: string;
  id: number;
}

export interface CarState {
  velocity: number;
  distance: number;
}