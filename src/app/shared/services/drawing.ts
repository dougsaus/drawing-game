import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DrawingState, Point, CanvasSize, DrawingMode } from '../models/drawing.models';

@Injectable({
  providedIn: 'root'
})
export class DrawingService {
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private lastPoint: Point | null = null;
  private isDrawing = false;

  private drawingStateSubject = new BehaviorSubject<DrawingState>({
    mode: 'draw',
    brushSize: 8,
    color: '#22d3ee',
    effectsEnabled: false
  });

  public drawingState$: Observable<DrawingState> = this.drawingStateSubject.asObservable();

  constructor() {}

  initializeCanvas(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    this.setupCanvasProperties();
  }

  private setupCanvasProperties(): void {
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
  }

  resizeCanvas(size: CanvasSize): void {
    if (!this.canvas) return;
    this.canvas.width = size.width;
    this.canvas.height = size.height;
    this.setupCanvasProperties();
  }

  updateDrawingState(updates: Partial<DrawingState>): void {
    const currentState = this.drawingStateSubject.value;
    const newState = { ...currentState, ...updates };
    this.drawingStateSubject.next(newState);
  }

  setMode(mode: DrawingMode): void {
    this.updateDrawingState({ mode });
  }

  setBrushSize(size: number): void {
    this.updateDrawingState({ brushSize: size });
  }

  setColor(color: string): void {
    this.updateDrawingState({ color });
  }

  toggleEffects(enabled: boolean): void {
    this.updateDrawingState({ effectsEnabled: enabled });
  }

  startDrawing(point: Point): void {
    this.isDrawing = true;
    this.lastPoint = point;
  }

  draw(currentPoint: Point): boolean {
    if (!this.isDrawing || !this.lastPoint || !this.ctx) return false;

    const state = this.drawingStateSubject.value;
    
    this.ctx.lineWidth = state.brushSize;
    this.ctx.globalCompositeOperation = state.mode === 'erase' ? 'destination-out' : 'source-over';
    this.ctx.strokeStyle = state.color;

    this.ctx.beginPath();
    this.ctx.moveTo(this.lastPoint.x, this.lastPoint.y);
    this.ctx.lineTo(currentPoint.x, currentPoint.y);
    this.ctx.stroke();

    this.lastPoint = currentPoint;
    return state.effectsEnabled;
  }

  stopDrawing(): void {
    this.isDrawing = false;
    this.lastPoint = null;
  }

  clearCanvas(): void {
    if (!this.ctx || !this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  saveCanvas(): void {
    if (!this.canvas) return;
    
    const link = document.createElement('a');
    link.download = 'drawing.png';
    link.href = this.canvas.toDataURL('image/png');
    link.click();
  }

  getCanvas(): HTMLCanvasElement | null {
    return this.canvas || null;
  }

  getContext(): CanvasRenderingContext2D | null {
    return this.ctx || null;
  }

  getCurrentState(): DrawingState {
    return this.drawingStateSubject.value;
  }

  isCurrentlyDrawing(): boolean {
    return this.isDrawing;
  }
}