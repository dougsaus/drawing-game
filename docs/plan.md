# Angular Conversion Plan: Hand Tracking Drawing Game

## Overview
Convert the existing HTML/JavaScript hand tracking drawing game into a structured Angular application following TDD principles and modern Angular patterns.

## Current Code Analysis
The existing code contains:
- MediaPipe hand tracking integration
- Canvas-based drawing with customizable brush tools
- Particle effects system
- Mouse input fallback
- Real-time video processing loop

## Conversion Steps

### Phase 1: Project Setup
1. **Initialize Angular Project**
   - Create new Angular project with routing
   - Install required dependencies (@mediapipe/tasks-vision)
   - Configure TypeScript strict mode
   - Set up testing environment (Jest/Jasmine + Testing Library)

2. **Project Structure Setup**
   - Create feature modules (drawing, hand-tracking)
   - Set up shared services directory
   - Create models/interfaces directory

### Phase 2: Core Services (TDD Approach)
1. **Hand Tracking Service**
   - Write tests for hand tracking initialization
   - Implement MediaPipe HandLandmarker integration
   - Test gesture detection (pinch detection)
   - Handle camera permissions and setup

2. **Drawing Service** 
   - Write tests for drawing operations
   - Implement canvas context management
   - Test brush modes (draw/erase)
   - Test stroke rendering with different sizes/colors

3. **Particle Effects Service**
   - Write tests for particle creation/animation
   - Implement particle lifecycle management
   - Test effect spawning and rendering

### Phase 3: Main Drawing Component
1. **Component Structure**
   - Write tests for component initialization
   - Implement template with canvas and toolbar
   - Test component lifecycle (ngOnInit, ngOnDestroy)
   - Test canvas resizing functionality

2. **User Interface**
   - Write tests for toolbar interactions
   - Implement brush controls (size, color, mode)
   - Test effects toggle functionality
   - Test save/clear operations

### Phase 4: Integration & Animation Loop
1. **Service Integration**
   - Write tests for service coordination
   - Implement main animation loop using Angular patterns
   - Test hand tracking + drawing integration
   - Handle error states and fallbacks

2. **Mouse Input Fallback**
   - Write tests for mouse event handling
   - Implement mouse drawing as fallback
   - Test switching between hand/mouse input

### Phase 5: Polish & Optimization
1. **Performance Optimization**
   - Test canvas rendering performance
   - Implement proper cleanup in ngOnDestroy
   - Test memory leak prevention

2. **User Experience**
   - Write tests for responsive design
   - Implement proper loading states
   - Test error handling and user feedback

## Key Angular Patterns to Implement

### Services
- `HandTrackingService`: MediaPipe integration
- `DrawingService`: Canvas operations and state
- `ParticleEffectsService`: Particle system management

### Models/Interfaces
```typescript
interface Point { x: number; y: number; }
interface DrawingState { mode: 'draw' | 'erase'; brushSize: number; color: string; }
interface Particle { x: number; y: number; vx: number; vy: number; life: number; color: string; }
```

### Component Structure
```
DrawingGameComponent
├── drawing-toolbar.component
├── drawing-canvas.component
└── video-preview.component
```

## Testing Strategy
- Unit tests for each service method
- Component tests for user interactions
- Integration tests for hand tracking + drawing
- E2E tests for complete user workflows
- Mock MediaPipe for testing environments

## Dependencies to Add
- `@mediapipe/tasks-vision`
- `@types/dom-mediacapture-record` (for video API types)
- Testing utilities for canvas testing

## Migration Notes
- Convert global variables to service properties
- Replace DOM queries with ViewChild/template references  
- Convert event listeners to Angular event binding
- Use Angular lifecycle hooks instead of window load events
- Implement proper TypeScript typing throughout