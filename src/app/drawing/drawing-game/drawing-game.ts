import { Component, ElementRef, ViewChild, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HandTrackingService } from '../../shared/services/hand-tracking';
import { DrawingService } from '../../shared/services/drawing';
import { ParticleEffectsService } from '../../shared/services/particle-effects';
import { DrawingMode, Point } from '../../shared/models/drawing.models';
import { Subject, takeUntil, combineLatest } from 'rxjs';

@Component({
  selector: 'app-drawing-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drawing-game.html',
  styleUrl: './drawing-game.css'
})
export class DrawingGameComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('video', { static: true }) videoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('board', { static: true }) boardRef!: ElementRef<HTMLDivElement>;

  private destroy$ = new Subject<void>();
  private animationFrameId: number | null = null;
  private mouseDrawing = false;

  constructor(
    public drawingService: DrawingService,
    private handTrackingService: HandTrackingService,
    private particleEffectsService: ParticleEffectsService
  ) {}

  async ngOnInit(): Promise<void> {
    try {
      await this.initializeServices();
      this.setupEventListeners();
      this.startAnimationLoop();
    } catch (error) {
      console.error('Failed to initialize drawing game:', error);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    this.handTrackingService.destroy();
    this.stopCamera();
  }

  private async initializeServices(): Promise<void> {
    // Initialize canvas
    this.drawingService.initializeCanvas(this.canvasRef.nativeElement);
    this.resizeCanvas();

    // Initialize camera
    await this.initializeCamera();

    // Initialize hand tracking
    await this.handTrackingService.initialize();
  }

  private async initializeCamera(): Promise<void> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      this.videoRef.nativeElement.srcObject = stream;
      await this.videoRef.nativeElement.play();
    } catch (error) {
      console.warn('Camera not available, using mouse input only:', error);
    }
  }

  private setupEventListeners(): void {
    // Subscribe to hand tracking gestures
    this.handTrackingService.gestureState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(gestureState => {
        // Gesture state logging removed
        
        if (gestureState.fingerTipPosition && gestureState.isDrawing) {
          // Check if we're already drawing
          if (!this.drawingService.isCurrentlyDrawing()) {
            this.drawingService.startDrawing(gestureState.fingerTipPosition);
          } else {
            const shouldSpawnEffects = this.drawingService.draw(gestureState.fingerTipPosition);
            if (shouldSpawnEffects) {
              this.particleEffectsService.spawnParticles(gestureState.fingerTipPosition);
            }
          }
        } else if (!gestureState.isDrawing) {
          this.drawingService.stopDrawing();
        }
      });
  }

  private startAnimationLoop(): void {
    const loop = () => {
      // Clear canvas for effects
      const ctx = this.drawingService.getContext();
      if (ctx) {
        ctx.save();
        
        // Update and draw particles
        this.particleEffectsService.updateAndDrawParticles(ctx);
        
        // Detect hands if video is available
        if (this.videoRef.nativeElement.srcObject) {
          const canvasRect = this.canvasRef.nativeElement.getBoundingClientRect();
          this.handTrackingService.detectHands(this.videoRef.nativeElement, canvasRect);
        }
        
        ctx.restore();
      }
      
      this.animationFrameId = requestAnimationFrame(loop);
    };
    
    loop();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.resizeCanvas();
  }

  private resizeCanvas(): void {
    const rect = this.boardRef.nativeElement.getBoundingClientRect();
    this.drawingService.resizeCanvas({ width: rect.width, height: rect.height });
  }

  // UI Event Handlers
  setDrawingMode(mode: DrawingMode): void {
    this.drawingService.setMode(mode);
  }

  onBrushSizeChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.drawingService.setBrushSize(parseFloat(target.value));
  }

  onColorChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.drawingService.setColor(target.value);
  }

  onEffectsToggle(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.drawingService.toggleEffects(target.checked);
  }

  clearCanvas(): void {
    this.drawingService.clearCanvas();
    this.particleEffectsService.clearParticles();
  }

  saveCanvas(): void {
    this.drawingService.saveCanvas();
  }

  // Mouse Event Handlers (fallback)
  onMouseDown(event: MouseEvent): void {
    this.mouseDrawing = true;
    const point = this.getMousePosition(event);
    this.drawingService.startDrawing(point);
  }

  onMouseMove(event: MouseEvent): void {
    if (!this.mouseDrawing) return;
    
    const point = this.getMousePosition(event);
    const shouldSpawnEffects = this.drawingService.draw(point);
    
    if (shouldSpawnEffects) {
      this.particleEffectsService.spawnParticles(point);
    }
  }

  onMouseUp(): void {
    this.mouseDrawing = false;
    this.drawingService.stopDrawing();
  }

  private getMousePosition(event: MouseEvent): Point {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  private stopCamera(): void {
    const video = this.videoRef.nativeElement;
    if (video.srcObject) {
      const stream = video.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  }
}