import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogueList } from './catalogue-list';

describe('CatalogueList', () => {
  let component: CatalogueList;
  let fixture: ComponentFixture<CatalogueList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogueList],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalogueList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
