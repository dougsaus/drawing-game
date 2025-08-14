import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HandDetectionResult, GestureState } from '../models/hand-tracking.models';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

@Injectable({
  providedIn: 'root'
})
export class HandTrackingService {
  private handLandmarker: any;
  private gestureStateSubject = new BehaviorSubject<GestureState>({
    isPinching: false,
    fingerTipPosition: null,
    isDrawing: false
  });

  public gestureState$: Observable<GestureState> = this.gestureStateSubject.asObservable();

  constructor() {}

  async initialize(): Promise<void> {
    try {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm'
      );
      
      this.handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'
        },
        numHands: 1,
        runningMode: 'VIDEO'
      });
      
      console.log('Hand tracking initialized successfully');
    } catch (error) {
      console.error('Failed to initialize hand tracking:', error);
      throw error;
    }
  }


  detectHands(video: HTMLVideoElement, canvasRect: DOMRect): void {
    if (!this.handLandmarker || !video) return;

    try {
      const result: HandDetectionResult = this.handLandmarker.detectForVideo(video, performance.now());
      
      if (result && result.landmarks.length > 0) {
        const landmarks = result.landmarks[0];
        const indexFinger = landmarks[8]; // Index finger tip
        const thumb = landmarks[4]; // Thumb tip
        
        // Convert normalized coordinates to canvas coordinates
        const x = (1 - indexFinger.x) * canvasRect.width;
        const y = indexFinger.y * canvasRect.height;
        
        // Calculate pinch gesture (distance between thumb and index finger)
        const pinchDistance = Math.hypot(indexFinger.x - thumb.x, indexFinger.y - thumb.y);
        const isPinching = pinchDistance < 0.05;
        
        
        const currentState = this.gestureStateSubject.value;
        const newState: GestureState = {
          isPinching,
          fingerTipPosition: { x, y },
          isDrawing: isPinching
        };

        // Only emit if state actually changed
        if (this.hasStateChanged(currentState, newState)) {
          this.gestureStateSubject.next(newState);
        }
      } else {
        // No hands detected
        const currentState = this.gestureStateSubject.value;
        if (currentState.fingerTipPosition !== null) {
          this.gestureStateSubject.next({
            isPinching: false,
            fingerTipPosition: null,
            isDrawing: false
          });
        }
      }
    } catch (error) {
      console.error('Hand detection error:', error);
    }
  }

  private hasStateChanged(current: GestureState, newState: GestureState): boolean {
    return (
      current.isPinching !== newState.isPinching ||
      current.isDrawing !== newState.isDrawing ||
      (current.fingerTipPosition?.x !== newState.fingerTipPosition?.x) ||
      (current.fingerTipPosition?.y !== newState.fingerTipPosition?.y)
    );
  }

  destroy(): void {
    if (this.handLandmarker) {
      this.handLandmarker.close();
      this.handLandmarker = null;
    }
  }
}