import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumniDashboard } from './alumni-dashboard';

describe('AlumniDashboard', () => {
  let component: AlumniDashboard;
  let fixture: ComponentFixture<AlumniDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumniDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumniDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
