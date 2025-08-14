# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Angular application that implements a hand-tracked drawing game using MediaPipe. Users can draw on a canvas using hand gestures (pinch to draw) detected through their camera, with optional particle effects and mouse fallback support.

## Commands

- `ng serve` - Start development server (http://localhost:4200)
- `ng build` - Build the application for production
- `ng build --watch` - Build with file watching for development
- `ng test` - Run unit tests
- `ng lint` - Run linting (if configured)

## Project Structure

### Core Architecture
- **Standalone Components**: Uses Angular 20's standalone component architecture
- **Service-based Architecture**: Core functionality separated into injectable services
- **Lazy Loading**: Drawing module is lazy-loaded for better performance

### Key Services
- `HandTrackingService` (`src/app/shared/services/hand-tracking.ts`): MediaPipe integration for gesture detection
- `DrawingService` (`src/app/shared/services/drawing.ts`): Canvas drawing operations and state management  
- `ParticleEffectsService` (`src/app/shared/services/particle-effects.ts`): Particle system for visual effects

### Components
- `DrawingGameComponent` (`src/app/drawing/drawing-game/`): Main game interface with camera, canvas, and toolbar

### Models
- `drawing.models.ts`: Point, DrawingState, Particle interfaces
- `hand-tracking.models.ts`: Hand detection and gesture state interfaces

## Dependencies

- `@mediapipe/tasks-vision`: Hand tracking and gesture recognition
- MediaPipe script loaded via CDN in index.html

## Technical Notes

- Uses HTML5 Canvas for drawing operations
- Requires camera permissions for hand tracking
- Falls back to mouse input if camera unavailable
- Real-time animation loop for hand detection and particle effects
- Responsive canvas that resizes with window

## Development Notes

- Hand tracking initialization is async and may fail without camera access
- Canvas context operations use composite modes for erase functionality
- Particle effects run on requestAnimationFrame loop
- Drawing state is reactive using RxJS BehaviorSubject