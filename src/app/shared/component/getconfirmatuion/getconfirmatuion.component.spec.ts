import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetconfirmatuionComponent } from './getconfirmatuion.component';

describe('GetconfirmatuionComponent', () => {
  let component: GetconfirmatuionComponent;
  let fixture: ComponentFixture<GetconfirmatuionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetconfirmatuionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetconfirmatuionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
