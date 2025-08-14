import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrawingGame } from './drawing-game';

describe('DrawingGame', () => {
  let component: DrawingGame;
  let fixture: ComponentFixture<DrawingGame>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrawingGame]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DrawingGame);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
