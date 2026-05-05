import { TestBed } from '@angular/core/testing';
import { Register } from './register';

describe('Register Component', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register] // ✅ standalone component
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Register);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});