export interface Point {
  x: number;
  y: number;
}

export interface DrawingState {
  mode: 'draw' | 'erase';
  brushSize: number;
  color: string;
  effectsEnabled: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export interface CanvasSize {
  width: number;
  height: number;
}

export type DrawingMode = 'draw' | 'erase';