import { Injectable } from '@angular/core';
import { Particle, Point } from '../models/drawing.models';

@Injectable({
  providedIn: 'root'
})
export class ParticleEffectsService {
  private particles: Particle[] = [];
  private readonly effectColors = ['#FFD700', '#FF69B4', '#00FFFF', '#ADFF2F', '#FFA500'];

  constructor() {}

  spawnParticles(position: Point, count: number = 3): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: position.x,
        y: position.y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        life: 30,
        color: this.getRandomEffectColor()
      });
    }
  }

  updateAndDrawParticles(ctx: CanvasRenderingContext2D): void {
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';

    this.particles.forEach(particle => {
      // Draw particle
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Update particle physics
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.05; // gravity
      particle.life--;
    });

    // Remove dead particles
    this.particles = this.particles.filter(particle => particle.life > 0);

    ctx.restore();
  }

  clearParticles(): void {
    this.particles = [];
  }

  getParticleCount(): number {
    return this.particles.length;
  }

  private getRandomEffectColor(): string {
    return this.effectColors[Math.floor(Math.random() * this.effectColors.length)];
  }
}