export interface HandLandmark {
  x: number;
  y: number;
  z?: number;
}

export interface HandDetectionResult {
  landmarks: HandLandmark[][];
  handednesses?: any[];
}

export interface GestureState {
  isPinching: boolean;
  fingerTipPosition: { x: number; y: number } | null;
  isDrawing: boolean;
}