import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReadingListForm } from './reading-list-form';

describe('ReadingListForm', () => {
  let component: ReadingListForm;
  let fixture: ComponentFixture<ReadingListForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingListForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadingListForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
