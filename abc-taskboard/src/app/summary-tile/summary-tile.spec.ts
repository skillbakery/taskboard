import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SummaryTile } from './summary-tile';

describe('SummaryTile', () => {
  let component: SummaryTile;
  let fixture: ComponentFixture<SummaryTile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryTile],
    }).compileComponents();

    fixture = TestBed.createComponent(SummaryTile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
